/**
 * Host half of dsh-harbor.
 *
 * Exposes a lightweight local Git repository inspection endpoint so the client
 * can accurately determine:
 * 1. Whether a project root contains a `.git` directory/file
 * 2. The project's actual main/default branch (e.g. main / master / current HEAD)
 */

import fs from 'node:fs';
import path from 'node:path';

export const name = 'dsh-harbor';

function inspectGitRepo(dirPath) {
  if (!dirPath || typeof dirPath !== 'string') {
    return { isGit: false, defaultBranch: '', currentBranch: '' };
  }
  try {
    const gitPath = path.join(dirPath, '.git');
    if (!fs.existsSync(gitPath)) {
      return { isGit: false, defaultBranch: '', currentBranch: '' };
    }

    let gitDir = gitPath;
    const stat = fs.statSync(gitPath);
    if (stat.isFile()) {
      const content = fs.readFileSync(gitPath, 'utf8').trim();
      const match = content.match(/^gitdir:\s*(.+)$/i);
      if (match) {
        gitDir = path.resolve(dirPath, match[1].trim());
      }
    }

    let currentBranch = '';
    const headPath = path.join(gitDir, 'HEAD');
    if (fs.existsSync(headPath)) {
      const head = fs.readFileSync(headPath, 'utf8').trim();
      const refMatch = head.match(/^ref:\s*refs\/heads\/(.+)$/);
      if (refMatch) currentBranch = refMatch[1].trim();
    }

    let defaultBranch = '';
    const originHeadPath = path.join(gitDir, 'refs', 'remotes', 'origin', 'HEAD');
    if (fs.existsSync(originHeadPath)) {
      const originHead = fs.readFileSync(originHeadPath, 'utf8').trim();
      const m = originHead.match(/^ref:\s*refs\/remotes\/origin\/(.+)$/);
      if (m) defaultBranch = m[1].trim();
    }

    if (!defaultBranch) {
      if (fs.existsSync(path.join(gitDir, 'refs', 'heads', 'main'))) {
        defaultBranch = 'main';
      } else if (fs.existsSync(path.join(gitDir, 'refs', 'heads', 'master'))) {
        defaultBranch = 'master';
      } else {
        const packedRefsPath = path.join(gitDir, 'packed-refs');
        if (fs.existsSync(packedRefsPath)) {
          const packed = fs.readFileSync(packedRefsPath, 'utf8');
          if (packed.includes('refs/heads/main') || packed.includes('refs/remotes/origin/main')) {
            defaultBranch = 'main';
          } else if (packed.includes('refs/heads/master') || packed.includes('refs/remotes/origin/master')) {
            defaultBranch = 'master';
          }
        }
      }
    }

    if (!defaultBranch) {
      defaultBranch = currentBranch || 'main';
    }

    return {
      isGit: true,
      defaultBranch,
      currentBranch: currentBranch || defaultBranch
    };
  } catch (e) {
    return { isGit: false, defaultBranch: '', currentBranch: '' };
  }
}

function mountGitRoute(routerLike) {
  if (!routerLike || typeof routerLike.get !== 'function') return;
  routerLike.get('/api/dsh-harbor/git-info', (arg1, arg2) => {
    const queryPath = arg1?.query?.path ?? '';
    const info = inspectGitRepo(typeof queryPath === 'string' ? queryPath : '');
    if (arg2 && typeof arg2.json === 'function') {
      arg2.json(info);
      return;
    }
    if (arg2 && typeof arg2.end === 'function') {
      arg2.setHeader?.('Content-Type', 'application/json; charset=utf-8');
      arg2.end(JSON.stringify(info));
      return;
    }
    if (arg1) {
      arg1.type = 'application/json';
      arg1.body = info;
    }
  });
}

export function apply(ctx) {
  try {
    if (typeof ctx.inject === 'function') {
      ctx.inject(['server'], (innerCtx) => {
        mountGitRoute(innerCtx.server);
      });
    } else if (ctx.server) {
      mountGitRoute(ctx.server);
    } else if (ctx.router) {
      mountGitRoute(ctx.router);
    }
  } catch (e) {
    // 宿主未提供 server 服务时静默降级，不影响插件客户端加载
  }
}
