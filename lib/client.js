/**
 * dsh-harbor — 面向 DeepSeek Harness 的极简中文侧边栏工作台。
 *
 * 核心设计原则：
 * 1. 纯中文、无图标的克制排版，原生融入 DeepSeek Harness 浅/深色主题
 * 2. 顶层「需求 | 项目」视图切换，次级「工作树 | 会话」模式切换
 * 3. 完整的工作树管理闭环：展示、新建、编辑、删除与一键进入会话
 * 4. 需求详情抽屉：支持状态切换、验收标准、决策记录及关联工作树管理
 * 5. 统一将「新建需求 / 新建工作树」固定在侧边栏左下角
 */

window.__ModuleLoader__.load({
  id: 'dsh-harbor',
  factory: () => {
    var module = { exports: {} };
    var exports = module.exports;

    const STORAGE_KEY = 'dsh.harbor.canonical.v1';
    const STYLE_ID = 'dsh-harbor-canonical-styles';
    const ROOT_ID = 'dsh-harbor-root';
    const HUB_DRAWER_ID = 'dsh-harbor-hub-panel';
    const MODAL_ID = 'dsh-harbor-modal';
    const TOAST_ID = 'dsh-harbor-toast';
    const MENU_ID = 'dsh-harbor-menu';

    const ICONS = {
      more: '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="3.5" cy="8" r="1.2"/><circle cx="8" cy="8" r="1.2"/><circle cx="12.5" cy="8" r="1.2"/></svg>',
      close: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
      plus: '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>',
      edit: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.3 2.7a1.5 1.5 0 0 1 2.1 2.1L5.8 12.4 3 13l.6-2.8 7.7-7.5z"/></svg>',
      trash: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.8 4.2h10.4M6.2 4.2V3a1 1 0 0 1 1-1h1.6a1 1 0 0 1 1 1v1.2M4.4 4.2l.6 8.5a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.6-8.5"/></svg>',
      info: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M5.5 6h5M5.5 8.5h5M5.5 11h3"/></svg>',
      branch: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="4.5" cy="3.8" r="1.5"/><circle cx="4.5" cy="12.2" r="1.5"/><circle cx="11.5" cy="6.2" r="1.5"/><path d="M4.5 5.3v5.4M4.5 10.7c0-2.5 7-1.4 7-3"/></svg>',
      chat: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3.5h10a1.2 1.2 0 0 1 1.2 1.2v6.2a1.2 1.2 0 0 1-1.2 1.2H6.4L3.5 14v-1.9H3a1.2 1.2 0 0 1-1.2-1.2V4.7A1.2 1.2 0 0 1 3 3.5z"/></svg>',
      folder: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.2 4.4A1.2 1.2 0 0 1 3.4 3.2h3l1.3 1.4h4.9a1.2 1.2 0 0 1 1.2 1.2v5.8a1.2 1.2 0 0 1-1.2 1.2H3.4a1.2 1.2 0 0 1-1.2-1.2V4.4z"/></svg>',
      chevronRight: '<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>',
      chevronDown: '<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 6L8 10.5 12.5 6"/></svg>',
      worktreeMini: '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.2 4.5A1.2 1.2 0 0 1 3.4 3.3h2.9l1.3 1.3h5a1.2 1.2 0 0 1 1.2 1.2v5.7a1.2 1.2 0 0 1-1.2 1.2H3.4a1.2 1.2 0 0 1-1.2-1.2V4.5z"/></svg>',
      branchMini: '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="4.5" cy="3.8" r="1.5"/><circle cx="4.5" cy="12.2" r="1.5"/><circle cx="11.5" cy="6.2" r="1.5"/><path d="M4.5 5.3v5.4M4.5 10.7c0-2.5 7-1.4 7-3"/></svg>'
    };

    const FEATURE_STATUS_MAP = {
      working: { label: '进行中', tone: 'amber' },
      'needs-you': { label: '待处理', tone: 'blue' },
      parked: { label: '已休眠', tone: 'muted' }
    };

    const WORKTREE_STATUS_MAP = {
      clean: { label: '干净', tone: 'green' },
      dirty: { label: '有改动', tone: 'amber' },
      archived: { label: '已归档', tone: 'muted' }
    };

    /* ------------------------------------------------------------------ *
     * State Management
     * ------------------------------------------------------------------ */

    function emptyState() {
      return {
        version: 2,
        surface: 'features',        // 'features' | 'projects'
        firstLevel: 'workspaces',   // 'workspaces' (工作树) | 'threads' (会话)
        expandedFeatures: {},       // id -> boolean
        expandedProjects: {},       // workspaceId -> boolean
        expandedWorktrees: {},      // wtId -> boolean
        activeWorktreeId: '',
        features: [
          {
            id: 'feat-oauth',
            name: '用户鉴权与登录接入',
            status: 'working',
            branch: '功能/登录鉴权',
            workspaceIds: [],
            brief: {
              goal: '完成第三方授权接入与安全令牌签发机制',
              criteria: [
                '回调验签与令牌自动续期',
                '前端登录弹窗与请求拦截器',
                '核心链路单元测试覆盖率达到 85%'
              ]
            },
            decisions: [
              { title: '采用非对称密钥签名机制', status: '已确认', time: '2026-11-20' }
            ]
          }
        ],
        worktrees: []
      };
    }

    function normalizeState(raw) {
      const base = emptyState();
      const merged = { ...base, ...(raw || {}) };
      if (!Array.isArray(merged.features)) merged.features = base.features;
      if (!Array.isArray(merged.worktrees)) merged.worktrees = [];
      merged.worktrees.forEach(wt => {
        if (!Array.isArray(wt.sessionIds)) wt.sessionIds = [];
      });
      if (!merged.expandedFeatures || typeof merged.expandedFeatures !== 'object') {
        merged.expandedFeatures = {};
      }
      if (!merged.expandedProjects || typeof merged.expandedProjects !== 'object') {
        merged.expandedProjects = {};
      }
      if (!merged.expandedWorktrees || typeof merged.expandedWorktrees !== 'object') {
        merged.expandedWorktrees = {};
      }
      return merged;
    }

    function loadState() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return emptyState();
        return normalizeState(JSON.parse(raw));
      } catch (e) {
        return emptyState();
      }
    }

    function saveState(state) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    /* ------------------------------------------------------------------ *
     * Styles (极简、纯文字、原生融合 DeepSeek Harness)
     * ------------------------------------------------------------------ */

    function ensureStyles() {
      let style = document.getElementById(STYLE_ID);
      if (!style) {
        style = document.createElement('style');
        style.id = STYLE_ID;
        document.head.appendChild(style);
      }
      style.textContent = `
        /* 根容器：占满工作区高度，保证底部操作栏稳定贴底 */
        #${ROOT_ID} {
          flex: 1 1 auto;
          min-height: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          user-select: none;
          font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
          color: CanvasText;
        }

        /* 1. 顶层单行极简下划线标签栏（左：需求 / 项目；右：新建 + 模式图标） */
        .harbor-segmented-bar {
          flex: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 30px;
          margin: 2px 10px 6px;
          padding: 0 2px;
          border-bottom: 1px solid color-mix(in srgb, CanvasText 8%, transparent);
          gap: 8px;
        }

        .harbor-tabs-left {
          display: inline-flex;
          align-items: stretch;
          height: 100%;
          gap: 14px;
        }

        .harbor-tabs-right {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          flex-shrink: 0;
        }

        .harbor-toolbar-sep {
          width: 1px;
          height: 12px;
          margin: 0 3px;
          background: color-mix(in srgb, CanvasText 10%, transparent);
        }

        .harbor-segment-btn {
          position: relative;
          height: 100%;
          padding: 0 1px;
          border: 0;
          background: transparent;
          color: color-mix(in srgb, CanvasText 48%, transparent);
          font: inherit;
          font-size: 12px;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: color 120ms ease;
          white-space: nowrap;
        }
        .harbor-segment-btn:hover {
          color: color-mix(in srgb, CanvasText 82%, transparent);
        }
        .harbor-segment-btn[data-active="true"] {
          color: CanvasText;
          font-weight: 600;
        }
        .harbor-segment-btn[data-active="true"]::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: -1px;
          height: 1.5px;
          border-radius: 1px;
          background: CanvasText;
        }

        .harbor-segment-count {
          font-size: 10.5px;
          font-weight: 500;
          font-variant-numeric: tabular-nums;
          color: color-mix(in srgb, CanvasText 36%, transparent);
        }
        .harbor-segment-btn[data-active="true"] .harbor-segment-count {
          color: color-mix(in srgb, CanvasText 56%, transparent);
        }

        /* 保留占位类，合并至顶栏后隐藏 */
        .harbor-sub-bar {
          display: none;
        }

        .harbor-sub-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 22px;
          padding: 0;
          border: 0;
          border-radius: 5px;
          background: transparent;
          color: color-mix(in srgb, CanvasText 54%, transparent);
          cursor: pointer;
          transition: background 120ms ease, color 120ms ease;
        }
        .harbor-sub-action:hover {
          background: color-mix(in srgb, CanvasText 7%, transparent);
          color: CanvasText;
        }

        .harbor-mode-tabs {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          flex-shrink: 0;
        }

        .harbor-mode-tab {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 22px;
          padding: 0;
          border: 0;
          border-radius: 5px;
          background: transparent;
          color: color-mix(in srgb, CanvasText 46%, transparent);
          cursor: pointer;
          transition: background 120ms ease, color 120ms ease;
        }
        .harbor-mode-tab:hover {
          color: CanvasText;
          background: color-mix(in srgb, CanvasText 6%, transparent);
        }
        .harbor-mode-tab[data-active="true"] {
          color: CanvasText;
          background: color-mix(in srgb, CanvasText 9%, transparent);
        }

        /* 3. 中部可滚动树形列表 */
        .harbor-tree-surface {
          flex: 1 1 auto;
          min-height: 0;
          overflow-y: auto;
          padding: 2px 8px 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .harbor-group {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        /* 一级行（需求 / 项目） */
        .harbor-row {
          position: relative;
          display: flex;
          align-items: center;
          min-height: 32px;
          padding: 4px 8px;
          border-radius: 7px;
          color: CanvasText;
          font-size: 12.5px;
          cursor: pointer;
          transition: background 120ms ease;
          gap: 6px;
        }
        .harbor-row:hover {
          background: color-mix(in srgb, CanvasText 5%, transparent);
        }
        .harbor-row[data-active="true"] {
          background: color-mix(in srgb, CanvasText 9%, transparent);
        }

        .harbor-row-main {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        .harbor-row-title-line {
          display: flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
        }

        .harbor-row-title {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-weight: 550;
          line-height: 1.35;
        }

        .harbor-row-meta {
          font-size: 11px;
          color: color-mix(in srgb, CanvasText 46%, transparent);
          white-space: nowrap;
          flex-shrink: 0;
          font-variant-numeric: tabular-nums;
        }

        /* 状态文字标签（极简低饱和） */
        .harbor-tag {
          font-size: 10.5px;
          line-height: 1;
          padding: 3px 6px;
          border-radius: 999px;
          font-weight: 500;
          flex-shrink: 0;
          white-space: nowrap;
        }
        .harbor-tag[data-tone="green"] {
          background: rgba(22, 163, 74, 0.11);
          color: #15803d;
        }
        .harbor-tag[data-tone="amber"] {
          background: rgba(217, 119, 6, 0.11);
          color: #b45309;
        }
        .harbor-tag[data-tone="blue"] {
          background: rgba(37, 99, 235, 0.11);
          color: #1d4ed8;
        }
        .harbor-tag[data-tone="muted"] {
          background: color-mix(in srgb, CanvasText 7%, transparent);
          color: color-mix(in srgb, CanvasText 54%, transparent);
        }

        @media (prefers-color-scheme: dark) {
          .harbor-tag[data-tone="green"] { color: #4ade80; background: rgba(74, 222, 128, 0.14); }
          .harbor-tag[data-tone="amber"] { color: #fbbf24; background: rgba(251, 191, 36, 0.14); }
          .harbor-tag[data-tone="blue"] { color: #60a5fa; background: rgba(96, 165, 250, 0.14); }
        }

        /* 悬停下拉触发器：仅占单个紧凑按钮，避免挤压行标题 */
        .harbor-row-actions {
          display: none;
          align-items: center;
          gap: 2px;
          flex-shrink: 0;
        }
        .harbor-row:hover .harbor-row-actions,
        .harbor-sub-row:hover .harbor-row-actions,
        .harbor-row[data-menu-open="true"] .harbor-row-actions,
        .harbor-sub-row[data-menu-open="true"] .harbor-row-actions {
          display: inline-flex;
        }
        .harbor-row:hover .harbor-hide-on-hover,
        .harbor-sub-row:hover .harbor-hide-on-hover,
        .harbor-row[data-menu-open="true"] .harbor-hide-on-hover,
        .harbor-sub-row[data-menu-open="true"] .harbor-hide-on-hover {
          display: none;
        }
        .harbor-row[data-menu-open="true"],
        .harbor-sub-row[data-menu-open="true"] {
          background: color-mix(in srgb, CanvasText 7%, transparent);
        }

        .harbor-menu-trigger {
          width: 22px;
          height: 22px;
          padding: 0;
          border: 0;
          border-radius: 5px;
          background: transparent;
          color: color-mix(in srgb, CanvasText 64%, transparent);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background 100ms ease, color 100ms ease;
        }
        .harbor-menu-trigger:hover,
        .harbor-row[data-menu-open="true"] .harbor-menu-trigger,
        .harbor-sub-row[data-menu-open="true"] .harbor-menu-trigger {
          background: color-mix(in srgb, CanvasText 10%, transparent);
          color: CanvasText;
        }

        .harbor-icon-btn {
          width: 24px;
          height: 24px;
          padding: 0;
          border: 0;
          border-radius: 6px;
          background: transparent;
          color: color-mix(in srgb, CanvasText 60%, transparent);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background 100ms ease, color 100ms ease;
          flex-shrink: 0;
        }
        .harbor-icon-btn:hover {
          background: color-mix(in srgb, CanvasText 8%, transparent);
          color: CanvasText;
        }
        .harbor-icon-btn[data-danger="true"]:hover {
          background: rgba(220, 38, 38, 0.12);
          color: #dc2626;
        }

        /* 统一浮动下拉菜单 */
        #${MENU_ID} {
          position: fixed;
          min-width: 128px;
          padding: 4px;
          border-radius: 8px;
          background: color-mix(in srgb, Canvas 98%, white 2%);
          border: 1px solid color-mix(in srgb, CanvasText 12%, transparent);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14), 0 1px 3px rgba(0, 0, 0, 0.06);
          z-index: 2147483646;
          display: flex;
          flex-direction: column;
          gap: 1px;
          font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
          color: CanvasText;
          user-select: none;
        }
        .harbor-menu-item {
          width: 100%;
          height: 28px;
          padding: 0 9px;
          border: 0;
          border-radius: 5px;
          background: transparent;
          color: CanvasText;
          font: inherit;
          font-size: 12px;
          font-weight: 450;
          text-align: left;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 7px;
          transition: background 100ms ease, color 100ms ease;
          white-space: nowrap;
        }
        .harbor-menu-item-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          opacity: 0.72;
          flex-shrink: 0;
        }
        .harbor-menu-item:hover {
          background: color-mix(in srgb, CanvasText 7%, transparent);
        }
        .harbor-menu-item[data-danger="true"] {
          color: #dc2626;
        }
        .harbor-menu-item[data-danger="true"]:hover {
          background: rgba(220, 38, 38, 0.1);
        }
        .harbor-menu-sep {
          height: 1px;
          margin: 3px 6px;
          background: color-mix(in srgb, CanvasText 8%, transparent);
        }

        .harbor-text-btn {
          height: 22px;
          padding: 0 6px;
          border: 0;
          border-radius: 5px;
          background: transparent;
          color: color-mix(in srgb, CanvasText 68%, transparent);
          font: inherit;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          transition: background 100ms ease, color 100ms ease;
          white-space: nowrap;
        }
        .harbor-text-btn:hover {
          background: color-mix(in srgb, CanvasText 10%, transparent);
          color: CanvasText;
        }
        .harbor-text-btn[data-danger="true"]:hover {
          background: rgba(220, 38, 38, 0.12);
          color: #dc2626;
        }

        /* 展开/折叠小箭头与轻量状态点 */
        .harbor-chevron {
          width: 14px;
          height: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: color-mix(in srgb, CanvasText 36%, transparent);
          flex-shrink: 0;
          transition: color 120ms ease;
        }
        .harbor-row:hover .harbor-chevron,
        .harbor-sub-row:hover .harbor-chevron {
          color: color-mix(in srgb, CanvasText 68%, transparent);
        }

        .harbor-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .harbor-status-dot[data-tone="green"] { background: #22c55e; }
        .harbor-status-dot[data-tone="amber"] { background: #f59e0b; }
        .harbor-status-dot[data-tone="muted"] { background: color-mix(in srgb, CanvasText 28%, transparent); }

        /* 二级子列表：工作树分组用纯缩进避免双竖线；直属会话保留单条细腻引导线 */
        .harbor-sub-list {
          display: flex;
          flex-direction: column;
          gap: 1px;
          margin-left: 14px;
          padding-left: 10px;
          border-left: 1px solid color-mix(in srgb, CanvasText 8%, transparent);
        }
        .harbor-sub-list[data-kind="worktrees"] {
          margin-left: 0;
          padding-left: 12px;
          border-left: 0;
          gap: 2px;
        }

        .harbor-sub-row {
          position: relative;
          display: flex;
          align-items: center;
          min-height: 28px;
          padding: 4px 8px;
          border-radius: 6px;
          cursor: pointer;
          transition: background 110ms ease;
          gap: 6px;
        }
        .harbor-sub-row:hover {
          background: color-mix(in srgb, CanvasText 5%, transparent);
        }
        .harbor-sub-row[data-kind="worktree"] {
          height: 28px;
          padding: 0 6px;
          gap: 5px;
        }
        .harbor-sub-row[data-kind="worktree"][data-active="true"] .harbor-wt-name {
          font-weight: 600;
          color: CanvasText;
        }

        .harbor-wt-name {
          font-size: 12px;
          font-weight: 500;
          color: color-mix(in srgb, CanvasText 88%, transparent);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .harbor-wt-branch {
          font-size: 11px;
          color: color-mix(in srgb, CanvasText 44%, transparent);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          min-width: 0;
        }

        .harbor-sub-title {
          font-size: 12px;
          font-weight: 450;
          color: color-mix(in srgb, CanvasText 84%, transparent);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          line-height: 1.35;
        }
        .harbor-sub-row:hover .harbor-sub-title {
          color: CanvasText;
        }

        .harbor-sub-desc {
          font-size: 11px;
          color: color-mix(in srgb, CanvasText 48%, transparent);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          line-height: 1.35;
        }

        .harbor-empty {
          padding: 18px 12px;
          text-align: center;
          font-size: 12px;
          color: color-mix(in srgb, CanvasText 44%, transparent);
          line-height: 1.6;
        }

        .harbor-sub-empty {
          padding: 4px 8px;
          font-size: 11px;
          color: color-mix(in srgb, CanvasText 42%, transparent);
        }

        .harbor-wt-block {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        /* 三级列表：工作树下属会话（仅在叶子层保留单条细腻引导线，视觉清爽） */
        .harbor-wt-sessions {
          display: flex;
          flex-direction: column;
          gap: 1px;
          margin: 1px 0 4px 12px;
          padding-left: 10px;
          border-left: 1px solid color-mix(in srgb, CanvasText 8%, transparent);
        }

        .harbor-wt-session-row {
          display: flex;
          align-items: center;
          height: 27px;
          padding: 0 8px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 450;
          color: color-mix(in srgb, CanvasText 82%, transparent);
          cursor: pointer;
          transition: background 110ms ease, color 110ms ease;
        }
        .harbor-wt-session-row:hover {
          background: color-mix(in srgb, CanvasText 5%, transparent);
          color: CanvasText;
        }
        .harbor-wt-session-title {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .harbor-wt-session-empty {
          display: flex;
          align-items: center;
          height: 25px;
          padding: 0 8px;
          border-radius: 6px;
          font-size: 11px;
          color: color-mix(in srgb, CanvasText 42%, transparent);
          cursor: pointer;
          transition: background 110ms ease, color 110ms ease;
        }
        .harbor-wt-session-empty:hover {
          background: color-mix(in srgb, CanvasText 5%, transparent);
          color: color-mix(in srgb, CanvasText 74%, transparent);
        }

        /* 会话行下的两项元信息：工作树 + 分支 */
        .harbor-session-meta-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 4px;
          margin-top: 2px;
        }
        .harbor-meta-chip {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          max-width: 100%;
          font-size: 10.5px;
          line-height: 1.3;
          padding: 1.5px 6px;
          border-radius: 5px;
          background: color-mix(in srgb, CanvasText 6%, transparent);
          color: color-mix(in srgb, CanvasText 62%, transparent);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .harbor-meta-chip-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: color-mix(in srgb, CanvasText 46%, transparent);
          flex-shrink: 0;
        }

        .harbor-sub-create-btn {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          height: 24px;
          margin: 2px 0 2px 4px;
          padding: 0 8px;
          border: 0;
          border-radius: 5px;
          background: transparent;
          color: color-mix(in srgb, CanvasText 48%, transparent);
          font: inherit;
          font-size: 11.5px;
          font-weight: 500;
          cursor: pointer;
          transition: background 120ms ease, color 120ms ease;
        }
        .harbor-sub-create-btn:hover {
          background: color-mix(in srgb, CanvasText 6%, transparent);
          color: CanvasText;
        }

        /* 4. 底部统一新建操作栏（固定在左下角，透明融入侧边栏底色） */
        .harbor-footer {
          flex: none;
          margin-top: auto;
          position: sticky;
          bottom: 0;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 6px;
          padding: 8px 10px 6px;
          border-top: 1px solid color-mix(in srgb, CanvasText 7%, transparent);
          background: transparent;
        }

        .harbor-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 28px;
          padding: 0 11px;
          border-radius: 8px;
          border: 1px solid color-mix(in srgb, CanvasText 12%, transparent);
          background: color-mix(in srgb, Canvas 96%, white 4%);
          color: CanvasText;
          font: inherit;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background 120ms ease, border-color 120ms ease, color 120ms ease, box-shadow 120ms ease;
          white-space: nowrap;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }
        .harbor-btn:hover {
          background: color-mix(in srgb, Canvas 90%, CanvasText 5%);
          border-color: color-mix(in srgb, CanvasText 20%, transparent);
        }
        .harbor-btn[data-variant="primary"] {
          background: CanvasText;
          color: Canvas;
          border-color: CanvasText;
          font-weight: 550;
          box-shadow: none;
        }
        .harbor-btn[data-variant="primary"]:hover {
          opacity: 0.88;
        }
        .harbor-footer .harbor-btn[data-variant="surface"] {
          background: color-mix(in srgb, Canvas 96%, white 4%);
          color: CanvasText;
          border-color: color-mix(in srgb, CanvasText 11%, transparent);
          font-weight: 550;
        }
        .harbor-footer .harbor-btn[data-variant="surface"]:hover {
          background: Canvas;
          border-color: color-mix(in srgb, CanvasText 20%, transparent);
        }
        .harbor-btn[data-variant="ghost"] {
          border-color: transparent;
          background: transparent;
          color: color-mix(in srgb, CanvasText 64%, transparent);
        }
        .harbor-btn[data-variant="ghost"]:hover {
          background: color-mix(in srgb, CanvasText 6%, transparent);
          color: CanvasText;
        }
        .harbor-btn[data-variant="danger"] {
          background: #dc2626;
          color: #ffffff;
          border-color: #dc2626;
        }
        .harbor-btn[data-variant="danger"]:hover {
          background: #b91c1c;
          border-color: #b91c1c;
        }

        /* 5. 需求详情抽屉 */
        #${HUB_DRAWER_ID} {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: min(400px, calc(100vw - 24px));
          background: color-mix(in srgb, Canvas 98%, CanvasText 2%);
          border-left: 1px solid color-mix(in srgb, CanvasText 10%, transparent);
          box-shadow: -12px 0 36px rgba(0, 0, 0, 0.16);
          display: flex;
          flex-direction: column;
          z-index: 2147483600;
          transform: translateX(100%);
          transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
          color: CanvasText;
          font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
        }
        #${HUB_DRAWER_ID}[data-open="true"] {
          transform: translateX(0);
        }

        .hub-header {
          padding: 14px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid color-mix(in srgb, CanvasText 8%, transparent);
          gap: 8px;
        }
        .hub-title {
          font-size: 14px;
          font-weight: 600;
        }
        .hub-body {
          flex: 1;
          padding: 16px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .hub-section {
          background: color-mix(in srgb, CanvasText 3%, transparent);
          border: 1px solid color-mix(in srgb, CanvasText 8%, transparent);
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 12.5px;
          line-height: 1.6;
        }
        .hub-section-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 12px;
          font-weight: 600;
          color: color-mix(in srgb, CanvasText 74%, transparent);
        }
        .hub-wt-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 7px 8px;
          border-radius: 7px;
          background: color-mix(in srgb, Canvas 90%, CanvasText 4%);
          border: 1px solid color-mix(in srgb, CanvasText 7%, transparent);
          margin-bottom: 6px;
        }
        .hub-wt-item:last-child {
          margin-bottom: 0;
        }
        .hub-footer {
          padding: 12px 16px;
          border-top: 1px solid color-mix(in srgb, CanvasText 8%, transparent);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        /* 6. 模态弹窗（极简悬浮面板风格） */
        @keyframes harborModalIn {
          from { opacity: 0; transform: translateY(6px) scale(0.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        #${MODAL_ID} {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.28);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2147483640;
          color: CanvasText;
          font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
        }
        #${MODAL_ID} .m-card {
          width: min(400px, calc(100vw - 32px));
          background: color-mix(in srgb, Canvas 99%, white 1%);
          border: 1px solid color-mix(in srgb, CanvasText 10%, transparent);
          border-radius: 14px;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.18), 0 4px 16px rgba(0, 0, 0, 0.06);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: harborModalIn 160ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        #${MODAL_ID} .m-head {
          padding: 18px 20px 6px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }
        #${MODAL_ID} .m-title {
          font-weight: 600;
          font-size: 15px;
          line-height: 1.35;
          color: CanvasText;
        }
        #${MODAL_ID} .m-subtitle {
          font-size: 11.5px;
          color: color-mix(in srgb, CanvasText 48%, transparent);
          margin-top: 2px;
        }
        #${MODAL_ID} .m-body {
          padding: 12px 20px 18px;
          display: flex;
          flex-direction: column;
          gap: 13px;
          max-height: 70vh;
          overflow-y: auto;
        }
        #${MODAL_ID} .m-field {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        #${MODAL_ID} .m-label {
          font-size: 11.5px;
          font-weight: 500;
          color: color-mix(in srgb, CanvasText 60%, transparent);
        }
        #${MODAL_ID} .m-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        #${MODAL_ID} input[type="text"],
        #${MODAL_ID} select,
        #${MODAL_ID} textarea {
          width: 100%;
          box-sizing: border-box;
          background: color-mix(in srgb, CanvasText 3%, Canvas);
          border: 1px solid color-mix(in srgb, CanvasText 11%, transparent);
          border-radius: 8px;
          padding: 0 11px;
          font: inherit;
          font-size: 12.5px;
          color: CanvasText;
          outline: none;
          transition: border-color 140ms ease, box-shadow 140ms ease, background 140ms ease;
        }
        #${MODAL_ID} input[type="text"]::placeholder,
        #${MODAL_ID} textarea::placeholder {
          color: color-mix(in srgb, CanvasText 36%, transparent);
        }
        #${MODAL_ID} input[type="text"],
        #${MODAL_ID} select {
          height: 34px;
        }
        #${MODAL_ID} select {
          appearance: none;
          -webkit-appearance: none;
          padding-right: 28px;
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 16 16' fill='none' stroke='%23888888' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 9px center;
        }
        #${MODAL_ID} textarea {
          padding: 8px 11px;
          min-height: 68px;
          resize: vertical;
          line-height: 1.5;
        }
        #${MODAL_ID} input[type="text"]:hover,
        #${MODAL_ID} select:hover,
        #${MODAL_ID} textarea:hover {
          border-color: color-mix(in srgb, CanvasText 20%, transparent);
        }
        #${MODAL_ID} input[type="text"]:focus,
        #${MODAL_ID} select:focus,
        #${MODAL_ID} textarea:focus {
          background: Canvas;
          border-color: #4d6bfe;
          box-shadow: 0 0 0 3px rgba(77, 107, 254, 0.14);
        }
        #${MODAL_ID} .m-seg {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3px;
          padding: 3px;
          border-radius: 8px;
          background: color-mix(in srgb, CanvasText 5%, transparent);
        }
        #${MODAL_ID} .m-seg-btn {
          height: 26px;
          border: 0;
          border-radius: 6px;
          background: transparent;
          color: color-mix(in srgb, CanvasText 56%, transparent);
          font: inherit;
          font-size: 11.5px;
          font-weight: 500;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          transition: background 120ms ease, color 120ms ease, box-shadow 120ms ease;
        }
        #${MODAL_ID} .m-seg-btn:hover {
          color: CanvasText;
        }
        #${MODAL_ID} .m-seg-btn[data-active="true"] {
          background: Canvas;
          color: CanvasText;
          font-weight: 550;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
        }
        #${MODAL_ID} .m-adv-toggle {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 2px 0;
          border: 0;
          background: transparent;
          color: color-mix(in srgb, CanvasText 50%, transparent);
          font: inherit;
          font-size: 11.5px;
          font-weight: 500;
          cursor: pointer;
          transition: color 120ms ease;
        }
        #${MODAL_ID} .m-adv-toggle:hover {
          color: CanvasText;
        }
        #${MODAL_ID} .m-adv-panel {
          display: none;
          flex-direction: column;
          gap: 11px;
          padding-top: 2px;
        }
        #${MODAL_ID} .m-adv-panel[data-open="true"] {
          display: flex;
        }
        #${MODAL_ID} .m-checkbox-row {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 12px;
          color: color-mix(in srgb, CanvasText 74%, transparent);
          cursor: pointer;
        }
        #${MODAL_ID} .m-foot {
          padding: 12px 20px;
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          background: color-mix(in srgb, CanvasText 2%, transparent);
          border-top: 1px solid color-mix(in srgb, CanvasText 6%, transparent);
        }
        #${MODAL_ID} .m-foot .harbor-btn {
          height: 31px;
          padding: 0 14px;
          border-radius: 8px;
          font-size: 12.5px;
        }

        /* 7. 轻量提示条 */
        #${TOAST_ID} {
          position: fixed;
          left: 16px;
          bottom: 52px;
          padding: 7px 12px;
          border-radius: 8px;
          background: CanvasText;
          color: Canvas;
          font-size: 12px;
          font-weight: 500;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
          z-index: 2147483645;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 160ms ease, transform 160ms ease;
          pointer-events: none;
          font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
        }
        #${TOAST_ID}[data-visible="true"] {
          opacity: 1;
          transform: translateY(0);
        }
      `;
    }

    /* ------------------------------------------------------------------ *
     * Core Runtime
     * ------------------------------------------------------------------ */

    function createRuntime(ctx) {
      const state = loadState();
      let root;
      let segBar;
      let subBar;
      let treeSurface;
      let footerBar;
      let hubDrawer;
      let modal;
      let menuEl;
      let menuAnchorBtn = null;
      let menuAnchorRow = null;
      let toastEl;
      let toastTimer;
      let timer;
      let observer;
      let currentHubFeatureId = null;
      let cachedNativeDisplay = '';
      let pendingSessionTarget = null;

      const workspaces = ctx.get('workspaces');
      const sessions = ctx.get('sessions');
      const uiWorkspace = ctx.get('uiWorkspace');

      function persist() {
        saveState(state);
      }

      function workspaceItems() {
        try {
          return workspaces?.list?.getSnapshot()?.items ?? [];
        } catch (e) {
          return [];
        }
      }

      function sessionItems() {
        try {
          return sessions?.list?.getSnapshot()?.byId ?? {};
        } catch (e) {
          return {};
        }
      }

      function titleOf(ws) {
        if (!ws) return '未指定项目';
        return typeof ws.title === 'string' && ws.title !== ''
          ? ws.title
          : String(ws.path ?? '未命名项目');
      }

      function findWorkspaceById(wsId) {
        return workspaceItems().find(w => w.workspaceId === wsId) || null;
      }

      function showToast(message) {
        if (!toastEl) {
          toastEl = document.createElement('div');
          toastEl.id = TOAST_ID;
          document.body.appendChild(toastEl);
        }
        toastEl.textContent = message;
        toastEl.setAttribute('data-visible', 'true');
        if (toastTimer) window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => {
          toastEl?.removeAttribute('data-visible');
        }, 2000);
      }

      const gitInfoCache = new Map();

      function hasExplicitGitField(ws) {
        if (!ws || typeof ws !== 'object') return false;
        return (
          'isGit' in ws || 'isGitRepo' in ws || 'hasGit' in ws ||
          'git' in ws || 'gitRoot' in ws || 'gitBranch' in ws ||
          'gitStatus' in ws || 'branch' in ws || 'repository' in ws ||
          'vcs' in ws || 'scm' in ws
        );
      }

      function probeGitInfo(ws) {
        const dirPath = ws?.path;
        if (!dirPath || typeof dirPath !== 'string' || gitInfoCache.has(dirPath)) return;
        gitInfoCache.set(dirPath, { status: 'loading' });
        if (typeof window.fetch !== 'function') {
          gitInfoCache.set(dirPath, { status: 'error' });
          return;
        }
        window.fetch(`/api/dsh-harbor/git-info?path=${encodeURIComponent(dirPath)}`)
          .then(res => (res.ok ? res.json() : null))
          .then(data => {
            if (data && typeof data.isGit === 'boolean') {
              gitInfoCache.set(dirPath, {
                status: 'done',
                isGit: data.isGit,
                defaultBranch: data.defaultBranch || '',
                currentBranch: data.currentBranch || ''
              });
              schedule();
            } else {
              gitInfoCache.set(dirPath, { status: 'error' });
            }
          })
          .catch(() => {
            gitInfoCache.set(dirPath, { status: 'error' });
          });
      }

      function isGitWorkspace(ws) {
        if (!ws || typeof ws !== 'object') return false;
        const cached = ws.path ? gitInfoCache.get(ws.path) : null;
        if (cached?.status === 'done') return Boolean(cached.isGit);
        if (ws.isGit === false || ws.isGitRepo === false || ws.hasGit === false) return false;
        if (ws.isGit === true || ws.isGitRepo === true || ws.hasGit === true) return true;
        if ('git' in ws) return Boolean(ws.git);
        if (ws.gitRoot || ws.gitBranch || ws.branch || ws.repository || ws.vcs === 'git' || ws.scm === 'git') {
          return true;
        }
        const allWs = workspaceItems();
        if (allWs.some(hasExplicitGitField)) return false;
        const title = titleOf(ws);
        if (!ws.path || title === 'default-workspace') return false;
        return true;
      }

      function getDefaultBranchForWorkspace(ws) {
        if (!ws || typeof ws !== 'object') return 'main';
        const cached = ws.path ? gitInfoCache.get(ws.path) : null;
        if (cached?.status === 'done' && cached.defaultBranch) return cached.defaultBranch;
        return (
          ws.defaultBranch ||
          ws.mainBranch ||
          ws.git?.defaultBranch ||
          ws.git?.mainBranch ||
          ws.gitBranch ||
          ws.branch ||
          ws.git?.branch ||
          'main'
        );
      }

      function ensureSeedWorktrees() {
        const wsList = workspaceItems();
        wsList.forEach(probeGitInfo);
        if (state.worktrees.length > 0 || wsList.length === 0) return;

        const firstGitWs = wsList.find(isGitWorkspace);
        if (!firstGitWs) return;
        const firstFeat = state.features[0];
        state.worktrees.push({
          id: 'wt-default-' + Date.now().toString(36),
          name: '主开发工作树',
          branch: getDefaultBranchForWorkspace(firstGitWs),
          path: firstGitWs.path || '',
          workspaceId: firstGitWs.workspaceId,
          featureId: firstFeat?.id || '',
          status: 'clean',
          note: '默认工作区跑道',
          sessionIds: [],
          updatedAt: new Date().toISOString().slice(0, 10)
        });
        persist();
      }

      /* --------------------------- DOM Mounting --------------------------- */

      function findNativeTree() {
        const row = document.querySelector('[data-row-key^="workspace:"]');
        if (row) {
          const tree = row.closest('[role="tree"]');
          if (tree) return tree;
        }
        return document.querySelector('[role="tree"]');
      }

      function ensureDOMMounts() {
        const nativeTree = findNativeTree();
        if (!nativeTree || !nativeTree.parentElement) return false;

        const host = nativeTree.parentElement;

        if (!root) {
          root = document.createElement('div');
          root.id = ROOT_ID;

          segBar = document.createElement('div');
          segBar.className = 'harbor-segmented-bar';
          segBar.setAttribute('role', 'tablist');

          subBar = document.createElement('div');
          subBar.className = 'harbor-sub-bar';

          treeSurface = document.createElement('div');
          treeSurface.className = 'harbor-tree-surface';

          footerBar = document.createElement('div');
          footerBar.className = 'harbor-footer';

          root.appendChild(segBar);
          root.appendChild(subBar);
          root.appendChild(treeSurface);
          root.appendChild(footerBar);
        }

        if (root.parentElement !== host) {
          cachedNativeDisplay = nativeTree.style.display;
          host.insertBefore(root, nativeTree);
        }

        // 隐藏原生树，避免「默认分组」等原生块与工作台视觉割裂
        if (nativeTree.style.display !== 'none') {
          nativeTree.style.display = 'none';
        }

        return true;
      }

      /* ------------------------------ Render ------------------------------ */

      function render() {
        ensureStyles();
        if (!ensureDOMMounts()) return;
        ensureSeedWorktrees();
        reconcilePendingSession();

        const isFeatures = state.surface === 'features';
        const isWorktrees = state.firstLevel === 'workspaces';
        const wsList = workspaceItems();

        // 1. 顶层单行极简下划线标签栏（左：需求 / 项目；右：新建需求 + 工作树/会话模式图标）
        segBar.innerHTML = `
          <div class="harbor-tabs-left">
            <button type="button" class="harbor-segment-btn" data-surface="features" data-active="${isFeatures}">
              <span>需求</span>
              <span class="harbor-segment-count">${state.features.length}</span>
            </button>
            <button type="button" class="harbor-segment-btn" data-surface="projects" data-active="${!isFeatures}">
              <span>项目</span>
              <span class="harbor-segment-count">${wsList.length}</span>
            </button>
          </div>
          <div class="harbor-tabs-right">
            ${isFeatures ? `<button type="button" class="harbor-sub-action" data-action="new-feature" title="新建需求" aria-label="新建需求">${ICONS.plus}</button><span class="harbor-toolbar-sep"></span>` : ''}
            <div class="harbor-mode-tabs">
              <button type="button" class="harbor-mode-tab" data-mode="workspaces" data-active="${isWorktrees}" title="工作树模式" aria-label="工作树模式">${ICONS.branch}</button>
              <button type="button" class="harbor-mode-tab" data-mode="threads" data-active="${!isWorktrees}" title="会话模式" aria-label="会话模式">${ICONS.chat}</button>
            </div>
          </div>
        `;

        // 2. 次级栏与底部栏合并隐藏，释放垂直空间
        subBar.innerHTML = '';
        footerBar.style.display = 'none';
        footerBar.innerHTML = '';

        bindChromeEvents();

        // 3. 渲染主体树
        if (isFeatures) {
          renderFeaturesTree();
        } else {
          renderProjectsTree();
        }

        // 若详情抽屉已打开，保持同步刷新
        if (currentHubFeatureId && hubDrawer?.getAttribute('data-open') === 'true') {
          const activeFeat = state.features.find(f => f.id === currentHubFeatureId);
          if (activeFeat) {
            renderHubDrawerContent(activeFeat);
          } else {
            closeHubDrawer();
          }
        }
      }

      function bindChromeEvents() {
        segBar.querySelectorAll('.harbor-segment-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const surface = btn.getAttribute('data-surface');
            if (state.surface === surface) return;
            state.surface = surface;
            persist();
            render();
          });
        });

        segBar.querySelectorAll('.harbor-mode-tab').forEach(btn => {
          btn.addEventListener('click', () => {
            const mode = btn.getAttribute('data-mode');
            if (state.firstLevel === mode) return;
            state.firstLevel = mode;
            persist();
            render();
          });
        });

        segBar.querySelector('[data-action="new-feature"]')?.addEventListener('click', () => {
          openFeatureModal(null);
        });
      }

      /* ------------------------- 需求视图渲染 ------------------------- */

      function getWorktreesForFeature(feat) {
        return state.worktrees.filter(wt => wt.featureId === feat.id);
      }

      function renderFeaturesTree() {
        treeSurface.innerHTML = '';
        const wsList = workspaceItems();
        const sMap = sessionItems();

        if (state.features.length === 0) {
          treeSurface.innerHTML = `
            <div class="harbor-empty">
              暂无需求<br>点击上方「新建需求」开始管理
            </div>
          `;
          return;
        }

        state.features.forEach(feat => {
          const isExpanded = state.expandedFeatures[feat.id] !== false;
          const featWorktrees = getWorktreesForFeature(feat);
          const statusMeta = FEATURE_STATUS_MAP[feat.status] || FEATURE_STATUS_MAP.working;

          const group = document.createElement('div');
          group.className = 'harbor-group';

          const row = document.createElement('div');
          row.className = 'harbor-row';
          row.innerHTML = `
            <span class="harbor-chevron">${isExpanded ? ICONS.chevronDown : ICONS.chevronRight}</span>
            <div class="harbor-row-main">
              <div class="harbor-row-title-line">
                <span class="harbor-row-title" title="${escapeHtml(feat.name)}">${escapeHtml(feat.name)}</span>
              </div>
            </div>
            <span class="harbor-tag harbor-hide-on-hover" data-tone="${statusMeta.tone}">${statusMeta.label}</span>
            <span class="harbor-row-meta harbor-hide-on-hover">${featWorktrees.length}</span>
            <div class="harbor-row-actions">
              <button type="button" class="harbor-menu-trigger" data-menu-trigger="true" title="更多操作" aria-label="更多操作">${ICONS.more}</button>
            </div>
          `;

          row.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-menu-trigger]');
            if (trigger) {
              e.stopPropagation();
              const gitWs = wsList.find(isGitWorkspace);
              const items = [
                { label: '查看详情', icon: ICONS.info, onClick: () => openHubDrawer(feat) },
                { label: '新建工作树', icon: ICONS.branch, onClick: () => openWorktreeModal(null, { featureId: feat.id, workspaceId: feat.workspaceIds[0] || gitWs?.workspaceId || '' }) },
                { label: '编辑需求', icon: ICONS.edit, onClick: () => openFeatureModal(feat) },
                { type: 'sep' },
                { label: '删除需求', icon: ICONS.trash, danger: true, onClick: () => openDeleteFeatureConfirm(feat) }
              ];
              openActionMenu(trigger, row, items);
              return;
            }
            closeActionMenu();
            state.expandedFeatures[feat.id] = !isExpanded;
            persist();
            renderFeaturesTree();
          });

          group.appendChild(row);

          if (isExpanded) {
            const subList = document.createElement('div');
            subList.className = 'harbor-sub-list';
            if (state.firstLevel === 'workspaces') subList.setAttribute('data-kind', 'worktrees');

            if (state.firstLevel === 'workspaces') {
              if (featWorktrees.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'harbor-sub-empty';
                empty.textContent = '暂无关联工作树';
                subList.appendChild(empty);
              } else {
                featWorktrees.forEach(wt => {
                  subList.appendChild(createWorktreeRow(wt));
                });
              }
            } else {
              // 会话模式：收集该需求关联仓库（或关联工作树所属仓库）的会话
              const wsIdSet = new Set([
                ...(feat.workspaceIds || []),
                ...featWorktrees.map(wt => wt.workspaceId).filter(Boolean)
              ]);
              const targetWs = wsIdSet.size > 0
                ? wsList.filter(w => wsIdSet.has(w.workspaceId))
                : wsList;

              const renderedSessions = [];
              targetWs.forEach(ws => {
                (ws.sessionIds || []).forEach(sId => {
                  const s = sMap[sId];
                  if (s) renderedSessions.push({ ws, sId, s });
                });
              });

              if (renderedSessions.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'harbor-sub-empty';
                empty.textContent = '暂无会话记录';
                subList.appendChild(empty);
              } else {
                renderedSessions.forEach(({ ws, sId, s }) => {
                  subList.appendChild(createSessionRow(ws, sId, s));
                });
              }
            }

            group.appendChild(subList);
          }

          treeSurface.appendChild(group);
        });
      }

      /* ------------------------- 项目视图渲染 ------------------------- */

      function renderProjectsTree() {
        treeSurface.innerHTML = '';
        const wsList = workspaceItems();
        const sMap = sessionItems();

        if (wsList.length === 0 && state.worktrees.length === 0) {
          treeSurface.innerHTML = `
            <div class="harbor-empty">
              暂无项目工作区<br>请先在上方添加本地项目
            </div>
          `;
          return;
        }

        wsList.forEach(ws => {
          const isGit = isGitWorkspace(ws);
          const isExpanded = state.expandedProjects[ws.workspaceId] !== false;
          const wsWorktrees = isGit ? state.worktrees.filter(wt => wt.workspaceId === ws.workspaceId) : [];
          const wsSessions = (ws.sessionIds || []).map(id => ({ id, s: sMap[id] })).filter(x => x.s);

          const group = document.createElement('div');
          group.className = 'harbor-group';

          const row = document.createElement('div');
          row.className = 'harbor-row';
          const countLabel = (state.firstLevel === 'workspaces' && isGit)
            ? `${wsWorktrees.length} 树`
            : `${wsSessions.length} 会话`;

          row.innerHTML = `
            <span class="harbor-chevron">${isExpanded ? ICONS.chevronDown : ICONS.chevronRight}</span>
            <div class="harbor-row-main">
              <div class="harbor-row-title-line">
                <span class="harbor-row-title" title="${escapeHtml(ws.path || titleOf(ws))}">${escapeHtml(titleOf(ws))}</span>
              </div>
            </div>
            <span class="harbor-row-meta harbor-hide-on-hover">${countLabel}</span>
            <div class="harbor-row-actions">
              ${isGit ? `<button type="button" class="harbor-menu-trigger" data-add-wt="true" title="新建工作树" aria-label="新建工作树">${ICONS.plus}</button>` : ''}
              <button type="button" class="harbor-menu-trigger" data-menu-trigger="true" title="更多操作" aria-label="更多操作">${ICONS.more}</button>
            </div>
          `;

          row.addEventListener('click', (e) => {
            const addWtBtn = e.target.closest('[data-add-wt]');
            if (addWtBtn) {
              e.stopPropagation();
              closeActionMenu();
              openWorktreeModal(null, { workspaceId: ws.workspaceId });
              return;
            }
            const trigger = e.target.closest('[data-menu-trigger]');
            if (trigger) {
              e.stopPropagation();
              const items = [];
              if (isGit) {
                items.push({ label: '新建工作树', icon: ICONS.branch, onClick: () => openWorktreeModal(null, { workspaceId: ws.workspaceId }) });
              }
              items.push({ label: '新建会话', icon: ICONS.chat, onClick: () => uiWorkspace?.startSession?.(ws.workspaceId) });
              openActionMenu(trigger, row, items);
              return;
            }
            closeActionMenu();
            state.expandedProjects[ws.workspaceId] = !isExpanded;
            persist();
            renderProjectsTree();
          });

          group.appendChild(row);

          if (isExpanded) {
            const subList = document.createElement('div');
            subList.className = 'harbor-sub-list';
            if (state.firstLevel === 'workspaces' && isGit) subList.setAttribute('data-kind', 'worktrees');

            if (state.firstLevel === 'workspaces' && isGit) {
              if (wsWorktrees.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'harbor-wt-session-empty';
                empty.textContent = '暂无工作树，点击新建';
                empty.addEventListener('click', (e) => {
                  e.stopPropagation();
                  openWorktreeModal(null, { workspaceId: ws.workspaceId });
                });
                subList.appendChild(empty);
              } else {
                wsWorktrees.forEach(wt => {
                  subList.appendChild(createWorktreeRow(wt));
                });
              }
            } else {
              if (wsSessions.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'harbor-sub-empty';
                empty.textContent = '暂无会话';
                subList.appendChild(empty);
              } else {
                wsSessions.forEach(({ id, s }) => {
                  subList.appendChild(createSessionRow(ws, id, s));
                });
              }
            }

            group.appendChild(subList);
          }

          treeSurface.appendChild(group);
        });

        // 展示未归属任何已知项目的工作树，防止数据遗漏
        const knownWsIds = new Set(wsList.map(w => w.workspaceId));
        const orphanWorktrees = state.worktrees.filter(wt => !wt.workspaceId || !knownWsIds.has(wt.workspaceId));
        if (state.firstLevel === 'workspaces' && orphanWorktrees.length > 0) {
          const group = document.createElement('div');
          group.className = 'harbor-group';

          const row = document.createElement('div');
          row.className = 'harbor-row';
          row.innerHTML = `
            <div class="harbor-row-main">
              <span class="harbor-row-title">独立工作树</span>
            </div>
            <span class="harbor-row-meta">${orphanWorktrees.length} 树</span>
          `;
          group.appendChild(row);

          const subList = document.createElement('div');
          subList.className = 'harbor-sub-list';
          orphanWorktrees.forEach(wt => subList.appendChild(createWorktreeRow(wt)));
          group.appendChild(subList);
          treeSurface.appendChild(group);
        }
      }

      /* ------------------------- 通用子行构建 ------------------------- */

      function reconcilePendingSession() {
        if (!pendingSessionTarget) return;
        if (Date.now() > pendingSessionTarget.expiresAt) {
          pendingSessionTarget = null;
          return;
        }
        const ws = findWorkspaceById(pendingSessionTarget.workspaceId);
        if (!ws) return;
        const newIds = (ws.sessionIds || []).filter(id => !pendingSessionTarget.knownIds.has(id));
        if (newIds.length === 0) return;

        const targetWt = state.worktrees.find(w => w.id === pendingSessionTarget.worktreeId);
        if (targetWt) {
          if (!Array.isArray(targetWt.sessionIds)) targetWt.sessionIds = [];
          newIds.forEach(id => {
            if (!targetWt.sessionIds.includes(id)) targetWt.sessionIds.unshift(id);
          });
          persist();
        }
        pendingSessionTarget = null;
      }

      function startSessionForWorktree(wt) {
        state.activeWorktreeId = wt.id;
        state.expandedWorktrees[wt.id] = true;
        persist();
        const ws = findWorkspaceById(wt.workspaceId);
        if (ws) {
          pendingSessionTarget = {
            workspaceId: ws.workspaceId,
            worktreeId: wt.id,
            knownIds: new Set(ws.sessionIds || []),
            expiresAt: Date.now() + 10000
          };
          uiWorkspace?.startSession?.(ws.workspaceId);
        } else {
          showToast(`工作树「${wt.name}」尚未关联项目`);
        }
        render();
      }

      function getSessionsForWorktree(wt) {
        const ws = findWorkspaceById(wt.workspaceId);
        if (!ws) return [];
        const sMap = sessionItems();
        const wsSessionIds = (ws.sessionIds || []).filter(id => Boolean(sMap[id]));
        if (wsSessionIds.length === 0) return [];

        const explicitIds = Array.isArray(wt.sessionIds)
          ? wt.sessionIds.filter(id => Boolean(sMap[id]))
          : [];

        const sameWsWorktrees = state.worktrees.filter(item => item.workspaceId === wt.workspaceId);
        const claimedByOthers = new Set();
        sameWsWorktrees.forEach(other => {
          if (other.id !== wt.id && Array.isArray(other.sessionIds)) {
            other.sessionIds.forEach(id => claimedByOthers.add(id));
          }
        });

        const isPrimaryForWs = sameWsWorktrees.length <= 1 || sameWsWorktrees[0]?.id === wt.id;
        const resultIds = [];
        const seen = new Set();

        explicitIds.forEach(id => {
          if (!seen.has(id)) {
            seen.add(id);
            resultIds.push(id);
          }
        });

        if (isPrimaryForWs) {
          wsSessionIds.forEach(id => {
            if (!seen.has(id) && !claimedByOthers.has(id)) {
              seen.add(id);
              resultIds.push(id);
            }
          });
        }

        return resultIds.map(id => ({ ws, sId: id, s: sMap[id] }));
      }

      function createWorktreeRow(wt) {
        const ws = findWorkspaceById(wt.workspaceId);
        const statusMeta = WORKTREE_STATUS_MAP[wt.status] || WORKTREE_STATUS_MAP.clean;
        const wtSessions = getSessionsForWorktree(wt);
        const isExpanded = state.expandedWorktrees[wt.id] !== false;

        const metaParts = [];
        if (state.surface === 'features' && ws) metaParts.push(titleOf(ws));
        if (wt.branch && wt.branch !== wt.name) metaParts.push(wt.branch);
        const inlineMeta = metaParts.join(' · ');

        const tooltipParts = [
          wt.name,
          `状态：${statusMeta.label}`,
          wt.branch ? `分支：${wt.branch}` : '',
          wt.path ? `路径：${wt.path}` : '',
          wt.note ? `备注：${wt.note}` : ''
        ].filter(Boolean);

        const block = document.createElement('div');
        block.className = 'harbor-wt-block';

        const subRow = document.createElement('div');
        subRow.className = 'harbor-sub-row';
        subRow.setAttribute('data-kind', 'worktree');
        subRow.setAttribute('data-active', String(state.activeWorktreeId === wt.id));
        subRow.title = tooltipParts.join('\n');

        subRow.innerHTML = `
          <span class="harbor-chevron">${isExpanded ? ICONS.chevronDown : ICONS.chevronRight}</span>
          <span class="harbor-status-dot" data-tone="${statusMeta.tone}" title="状态：${statusMeta.label}"></span>
          <div class="harbor-row-title-line" style="flex:1; min-width:0;">
            <span class="harbor-wt-name">${escapeHtml(wt.name)}</span>
            ${inlineMeta ? `<span class="harbor-wt-branch">${escapeHtml(inlineMeta)}</span>` : ''}
          </div>
          <span class="harbor-row-meta harbor-hide-on-hover">${wtSessions.length}</span>
          <div class="harbor-row-actions">
            <button type="button" class="harbor-menu-trigger" data-menu-trigger="true" title="更多操作" aria-label="更多操作">${ICONS.more}</button>
          </div>
        `;

        subRow.addEventListener('click', (e) => {
          const trigger = e.target.closest('[data-menu-trigger]');
          if (trigger) {
            e.stopPropagation();
            const items = [
              { label: '新建会话', icon: ICONS.chat, onClick: () => startSessionForWorktree(wt) },
              { label: '编辑工作树', icon: ICONS.edit, onClick: () => openWorktreeModal(wt, {}) },
              { type: 'sep' },
              { label: '删除工作树', icon: ICONS.trash, danger: true, onClick: () => openDeleteWorktreeConfirm(wt) }
            ];
            openActionMenu(trigger, subRow, items);
            return;
          }
          closeActionMenu();
          state.activeWorktreeId = wt.id;
          state.expandedWorktrees[wt.id] = !isExpanded;
          persist();
          render();
        });

        block.appendChild(subRow);

        if (isExpanded) {
          const sessionList = document.createElement('div');
          sessionList.className = 'harbor-wt-sessions';

          if (wtSessions.length === 0) {
            const emptyRow = document.createElement('div');
            emptyRow.className = 'harbor-wt-session-empty';
            emptyRow.textContent = '暂无会话，点击新建';
            emptyRow.addEventListener('click', (e) => {
              e.stopPropagation();
              startSessionForWorktree(wt);
            });
            sessionList.appendChild(emptyRow);
          } else {
            wtSessions.forEach(({ ws: itemWs, sId, s }) => {
              const sRow = document.createElement('div');
              sRow.className = 'harbor-wt-session-row';
              const sTitle = s?.title || `${titleOf(itemWs)} 会话`;
              sRow.title = sTitle;
              sRow.innerHTML = `<span class="harbor-wt-session-title">${escapeHtml(sTitle)}</span>`;
              sRow.addEventListener('click', (e) => {
                e.stopPropagation();
                state.activeWorktreeId = wt.id;
                persist();
                if (sId && uiWorkspace?.openSession) {
                  uiWorkspace.openSession(sId);
                } else if (itemWs?.workspaceId) {
                  uiWorkspace?.startSession?.(itemWs.workspaceId);
                }
              });
              sessionList.appendChild(sRow);
            });
          }

          block.appendChild(sessionList);
        }

        return block;
      }

      function findWorktreeForSession(ws, sId) {
        if (!isGitWorkspace(ws)) return null;
        if (sId) {
          const explicit = state.worktrees.find(wt => Array.isArray(wt.sessionIds) && wt.sessionIds.includes(sId));
          if (explicit) return explicit;
        }
        if (ws?.workspaceId) {
          return state.worktrees.find(wt => wt.workspaceId === ws.workspaceId) || null;
        }
        return null;
      }

      function createSessionRow(ws, sId, s) {
        const subRow = document.createElement('div');
        subRow.className = 'harbor-sub-row';
        const title = s?.title || `${titleOf(ws)} 会话`;
        const wt = findWorktreeForSession(ws, sId);
        const showRepoSubtitle = !wt && state.surface === 'features' && workspaceItems().length > 1;
        subRow.innerHTML = `
          <div class="harbor-row-main">
            <div class="harbor-sub-title">${escapeHtml(title)}</div>
            ${wt ? `
              <div class="harbor-session-meta-row">
                <span class="harbor-meta-chip" title="工作树：${escapeHtml(wt.name)}"><span class="harbor-meta-chip-icon">${ICONS.worktreeMini}</span><span>${escapeHtml(wt.name)}</span></span>
                ${wt.branch ? `<span class="harbor-meta-chip" title="分支：${escapeHtml(wt.branch)}"><span class="harbor-meta-chip-icon">${ICONS.branchMini}</span><span>${escapeHtml(wt.branch)}</span></span>` : ''}
              </div>
            ` : (showRepoSubtitle ? `<div class="harbor-sub-desc">${escapeHtml(titleOf(ws))}</div>` : '')}
          </div>
        `;
        subRow.addEventListener('click', () => {
          if (wt) {
            state.activeWorktreeId = wt.id;
            persist();
          }
          if (sId && uiWorkspace?.openSession) {
            uiWorkspace.openSession(sId);
          } else if (ws?.workspaceId) {
            uiWorkspace?.startSession?.(ws.workspaceId);
          }
        });
        return subRow;
      }

      /* ------------------------- 需求详情抽屉 ------------------------- */

      function ensureHubDrawer() {
        if (!hubDrawer) {
          hubDrawer = document.createElement('div');
          hubDrawer.id = HUB_DRAWER_ID;
          document.body.appendChild(hubDrawer);
        }
      }

      function closeHubDrawer() {
        currentHubFeatureId = null;
        hubDrawer?.removeAttribute('data-open');
      }

      function openHubDrawer(feature) {
        ensureHubDrawer();
        currentHubFeatureId = feature.id;
        renderHubDrawerContent(feature);
        hubDrawer.setAttribute('data-open', 'true');
      }

      function renderHubDrawerContent(feature) {
        const statusMeta = FEATURE_STATUS_MAP[feature.status] || FEATURE_STATUS_MAP.working;
        const linkedWorktrees = getWorktreesForFeature(feature);

        hubDrawer.innerHTML = `
          <div class="hub-header">
            <span class="hub-title">需求详情</span>
            <div style="display:flex; gap:2px;">
              <button type="button" class="harbor-icon-btn" id="hub-edit" title="编辑需求" aria-label="编辑需求">${ICONS.edit}</button>
              <button type="button" class="harbor-icon-btn" id="hub-close" title="关闭" aria-label="关闭">${ICONS.close}</button>
            </div>
          </div>
          <div class="hub-body">
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <div style="font-size:15px; font-weight:600;">${escapeHtml(feature.name)}</div>
                <span class="harbor-tag" data-tone="${statusMeta.tone}">${statusMeta.label}</span>
              </div>
              <div style="font-size:12px; color:color-mix(in srgb, CanvasText 54%, transparent); margin-top:4px;">
                默认分支：${escapeHtml(feature.branch || '未设置')}
              </div>
            </div>

            <div class="hub-section">
              <div class="hub-section-head">
                <span>关联工作树（${linkedWorktrees.length}）</span>
                <button type="button" class="harbor-icon-btn" id="hub-add-wt" title="新建工作树" aria-label="新建工作树">${ICONS.plus}</button>
              </div>
              ${linkedWorktrees.length === 0
                ? `<div style="font-size:12px; color:color-mix(in srgb, CanvasText 48%, transparent);">暂无关联工作树</div>`
                : linkedWorktrees.map(wt => {
                    const st = WORKTREE_STATUS_MAP[wt.status] || WORKTREE_STATUS_MAP.clean;
                    const ws = findWorkspaceById(wt.workspaceId);
                    return `
                      <div class="hub-wt-item">
                        <div style="min-width:0; flex:1;">
                          <div style="font-weight:550; font-size:12.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(wt.name)}</div>
                          <div style="font-size:11px; color:color-mix(in srgb, CanvasText 50%, transparent); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                            ${escapeHtml([ws ? titleOf(ws) : '', wt.branch].filter(Boolean).join(' · ') || '未设置分支')}
                          </div>
                        </div>
                        <span class="harbor-tag" data-tone="${st.tone}">${st.label}</span>
                        <button type="button" class="harbor-icon-btn" data-hub-wt-edit="${escapeHtml(wt.id)}" title="编辑工作树" aria-label="编辑工作树">${ICONS.edit}</button>
                        <button type="button" class="harbor-icon-btn" data-danger="true" data-hub-wt-del="${escapeHtml(wt.id)}" title="删除工作树" aria-label="删除工作树">${ICONS.trash}</button>
                      </div>
                    `;
                  }).join('')}
            </div>

            <div class="hub-section">
              <div class="hub-section-head">
                <span>验收标准</span>
              </div>
              <div style="margin-bottom:6px;">${escapeHtml(feature.brief?.goal || '暂无目标说明')}</div>
              ${(feature.brief?.criteria || []).length > 0
                ? `<div style="display:flex; flex-direction:column; gap:3px; color:color-mix(in srgb, CanvasText 76%, transparent);">
                    ${feature.brief.criteria.map((c, i) => `<div>${i + 1}. ${escapeHtml(c)}</div>`).join('')}
                  </div>`
                : ''}
            </div>

            <div class="hub-section">
              <div class="hub-section-head">
                <span>决策记录</span>
              </div>
              ${(feature.decisions || []).length > 0
                ? feature.decisions.map(d => `
                    <div style="border-left:2px solid color-mix(in srgb, CanvasText 22%, transparent); padding-left:8px; margin-bottom:6px;">
                      <div style="font-weight:500;">${escapeHtml(d.title)}</div>
                      <div style="font-size:11px; color:color-mix(in srgb, CanvasText 50%, transparent);">${escapeHtml(d.status)} · ${escapeHtml(d.time)}</div>
                    </div>
                  `).join('')
                : `<div style="font-size:12px; color:color-mix(in srgb, CanvasText 48%, transparent);">暂无决策记录</div>`}
            </div>
          </div>
          <div class="hub-footer">
            <button type="button" class="harbor-btn" data-variant="ghost" id="hub-delete-btn" style="color:#dc2626;">删除需求</button>
            <button type="button" class="harbor-btn" id="hub-park-btn">
              ${feature.status === 'parked' ? '唤醒需求' : '休眠需求'}
            </button>
          </div>
        `;

        hubDrawer.querySelector('#hub-close')?.addEventListener('click', closeHubDrawer);
        hubDrawer.querySelector('#hub-edit')?.addEventListener('click', () => openFeatureModal(feature));
        hubDrawer.querySelector('#hub-add-wt')?.addEventListener('click', () => {
          openWorktreeModal(null, { featureId: feature.id, workspaceId: feature.workspaceIds[0] || workspaceItems()[0]?.workspaceId || '' });
        });
        hubDrawer.querySelector('#hub-park-btn')?.addEventListener('click', () => {
          feature.status = feature.status === 'parked' ? 'working' : 'parked';
          persist();
          render();
          showToast(feature.status === 'parked' ? '需求已休眠' : '需求已唤醒');
        });
        hubDrawer.querySelector('#hub-delete-btn')?.addEventListener('click', () => {
          openDeleteFeatureConfirm(feature);
        });

        hubDrawer.querySelectorAll('[data-hub-wt-edit]').forEach(btn => {
          btn.addEventListener('click', () => {
            const wt = state.worktrees.find(item => item.id === btn.getAttribute('data-hub-wt-edit'));
            if (wt) openWorktreeModal(wt, {});
          });
        });

        hubDrawer.querySelectorAll('[data-hub-wt-del]').forEach(btn => {
          btn.addEventListener('click', () => {
            const wt = state.worktrees.find(item => item.id === btn.getAttribute('data-hub-wt-del'));
            if (wt) openDeleteWorktreeConfirm(wt);
          });
        });
      }

      /* ------------------------------ Modals ------------------------------ */

      function mountModal(innerHtml) {
        closeModal();
        modal = document.createElement('div');
        modal.id = MODAL_ID;
        modal.innerHTML = innerHtml;
        modal.addEventListener('click', (e) => {
          if (e.target === modal) closeModal();
        });
        document.body.appendChild(modal);
        const firstInput = modal.querySelector('input[type="text"]');
        if (firstInput) {
          firstInput.focus();
          firstInput.select();
        }
        return modal;
      }

      function closeModal() {
        if (modal) {
          modal.remove();
          modal = undefined;
        }
      }

      /* 1. 新建 / 编辑工作树弹窗 */
      function openWorktreeModal(existingWt, preset) {
        const isEdit = Boolean(existingWt);
        const wsList = workspaceItems().filter(w => isGitWorkspace(w) || (isEdit && w.workspaceId === existingWt.workspaceId) || (preset?.workspaceId && w.workspaceId === preset.workspaceId));
        const selectedWsId = isEdit
          ? existingWt.workspaceId
          : (preset?.workspaceId ?? wsList[0]?.workspaceId ?? '');
        const selectedWs = findWorkspaceById(selectedWsId);
        const selectedFeatId = isEdit
          ? (existingWt.featureId || '')
          : (preset?.featureId ?? (state.surface === 'features' ? (state.features[0]?.id || '') : ''));
        let selectedStatus = isEdit ? (existingWt.status || 'clean') : 'clean';
        let advOpen = isEdit && Boolean(existingWt.path || existingWt.note || selectedStatus !== 'clean');

        const el = mountModal(`
          <div class="m-card">
            <div class="m-head">
              <div>
                <div class="m-title">${isEdit ? '编辑工作树' : '新建工作树'}</div>
                ${selectedWs ? `<div class="m-subtitle">所属项目：${escapeHtml(titleOf(selectedWs))}</div>` : ''}
              </div>
              <button type="button" class="harbor-icon-btn" id="m-close" title="关闭" aria-label="关闭">${ICONS.close}</button>
            </div>
            <div class="m-body">
              <div class="m-field">
                <label class="m-label" for="wt-name">工作树名称</label>
                <input type="text" id="wt-name" placeholder="例如：支付回调开发" value="${escapeHtml(isEdit ? existingWt.name : '')}" />
              </div>
              <div class="m-field">
                <label class="m-label" for="wt-branch">分支名称</label>
                <input type="text" id="wt-branch" placeholder="留空则与工作树名称一致" value="${escapeHtml(isEdit ? existingWt.branch : '')}" />
              </div>
              <div class="m-row-2">
                <div class="m-field">
                  <label class="m-label" for="wt-ws">所属项目</label>
                  <select id="wt-ws">
                    <option value="">不指定项目</option>
                    ${wsList.map(w => `<option value="${escapeHtml(w.workspaceId)}" ${w.workspaceId === selectedWsId ? 'selected' : ''}>${escapeHtml(titleOf(w))}</option>`).join('')}
                  </select>
                </div>
                <div class="m-field">
                  <label class="m-label" for="wt-feat">关联需求</label>
                  <select id="wt-feat">
                    <option value="">不关联需求</option>
                    ${state.features.map(f => `<option value="${escapeHtml(f.id)}" ${f.id === selectedFeatId ? 'selected' : ''}>${escapeHtml(f.name)}</option>`).join('')}
                  </select>
                </div>
              </div>

              <button type="button" class="m-adv-toggle" id="wt-adv-toggle">
                <span id="wt-adv-chevron">${advOpen ? ICONS.chevronDown : ICONS.chevronRight}</span>
                <span>更多选项（状态、路径与备注）</span>
              </button>

              <div class="m-adv-panel" id="wt-adv-panel" data-open="${advOpen}">
                <div class="m-field">
                  <label class="m-label">当前状态</label>
                  <div class="m-seg" id="wt-status-seg">
                    <button type="button" class="m-seg-btn" data-status="clean" data-active="${selectedStatus === 'clean'}"><span class="harbor-status-dot" data-tone="green"></span>干净</button>
                    <button type="button" class="m-seg-btn" data-status="dirty" data-active="${selectedStatus === 'dirty'}"><span class="harbor-status-dot" data-tone="amber"></span>有改动</button>
                    <button type="button" class="m-seg-btn" data-status="archived" data-active="${selectedStatus === 'archived'}"><span class="harbor-status-dot" data-tone="muted"></span>已归档</button>
                  </div>
                </div>
                <div class="m-field">
                  <label class="m-label" for="wt-path">目录路径</label>
                  <input type="text" id="wt-path" placeholder="选填，例如：项目目录/.worktrees/任务名" value="${escapeHtml(isEdit ? (existingWt.path || '') : '')}" />
                </div>
                <div class="m-field">
                  <label class="m-label" for="wt-note">备注说明</label>
                  <input type="text" id="wt-note" placeholder="选填，简短记录用途或注意事项" value="${escapeHtml(isEdit ? (existingWt.note || '') : '')}" />
                </div>
              </div>
            </div>
            <div class="m-foot">
              <button type="button" class="harbor-btn" data-variant="ghost" id="m-cancel">取消</button>
              <button type="button" class="harbor-btn" data-variant="primary" id="m-submit">${isEdit ? '保存修改' : '创建工作树'}</button>
            </div>
          </div>
        `);

        el.querySelector('#wt-adv-toggle')?.addEventListener('click', () => {
          advOpen = !advOpen;
          el.querySelector('#wt-adv-panel')?.setAttribute('data-open', String(advOpen));
          const chev = el.querySelector('#wt-adv-chevron');
          if (chev) chev.innerHTML = advOpen ? ICONS.chevronDown : ICONS.chevronRight;
        });

        el.querySelectorAll('#wt-status-seg .m-seg-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            selectedStatus = btn.getAttribute('data-status') || 'clean';
            el.querySelectorAll('#wt-status-seg .m-seg-btn').forEach(b => {
              b.setAttribute('data-active', String(b === btn));
            });
          });
        });

        function submit() {
          const name = el.querySelector('#wt-name')?.value?.trim();
          const branch = el.querySelector('#wt-branch')?.value?.trim();
          const status = selectedStatus || 'clean';
          const workspaceId = el.querySelector('#wt-ws')?.value || '';
          const featureId = el.querySelector('#wt-feat')?.value || '';
          const path = el.querySelector('#wt-path')?.value?.trim() || '';
          const note = el.querySelector('#wt-note')?.value?.trim() || '';

          const finalName = name || branch;
          if (!finalName) {
            el.querySelector('#wt-name')?.focus();
            showToast('请填写工作树名称或分支名称');
            return;
          }

          if (isEdit) {
            existingWt.name = finalName;
            existingWt.branch = branch || finalName;
            existingWt.status = status;
            existingWt.workspaceId = workspaceId;
            existingWt.featureId = featureId;
            existingWt.path = path;
            existingWt.note = note;
            existingWt.updatedAt = new Date().toISOString().slice(0, 10);
            showToast(`已更新工作树「${finalName}」`);
          } else {
            const newWt = {
              id: 'wt-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
              name: finalName,
              branch: branch || finalName,
              status,
              workspaceId,
              featureId,
              path,
              note,
              sessionIds: [],
              updatedAt: new Date().toISOString().slice(0, 10)
            };
            state.worktrees.unshift(newWt);
            state.activeWorktreeId = newWt.id;
            if (featureId) state.expandedFeatures[featureId] = true;
            if (workspaceId) state.expandedProjects[workspaceId] = true;
            showToast(`已创建工作树「${finalName}」`);
          }

          persist();
          closeModal();
          render();
        }

        el.querySelector('#m-close')?.addEventListener('click', closeModal);
        el.querySelector('#m-cancel')?.addEventListener('click', closeModal);
        el.querySelector('#m-submit')?.addEventListener('click', submit);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
            e.preventDefault();
            submit();
          }
        });
      }

      /* 2. 新建 / 编辑需求弹窗 */
      function openFeatureModal(existingFeat) {
        const isEdit = Boolean(existingFeat);
        const wsList = workspaceItems();
        const defaultGitWs = wsList.find(isGitWorkspace) || wsList[0] || null;
        const selectedWsId = isEdit
          ? (existingFeat.workspaceIds?.[0] || '')
          : (defaultGitWs?.workspaceId || '');
        const initialWs = findWorkspaceById(selectedWsId);
        const initialMainBranch = getDefaultBranchForWorkspace(initialWs);
        const initialIsGit = isGitWorkspace(initialWs);
        const selectedStatus = isEdit ? (existingFeat.status || 'working') : 'working';

        const el = mountModal(`
          <div class="m-card">
            <div class="m-head">
              <div>
                <div class="m-title">${isEdit ? '编辑需求' : '新建需求'}</div>
              </div>
              <button type="button" class="harbor-icon-btn" id="m-close" title="关闭" aria-label="关闭">${ICONS.close}</button>
            </div>
            <div class="m-body">
              <div class="m-field">
                <label class="m-label" for="feat-name">需求名称</label>
                <input type="text" id="feat-name" placeholder="例如：支付网关接入" value="${escapeHtml(isEdit ? existingFeat.name : '')}" />
              </div>
              <div class="m-row-2">
                <div class="m-field">
                  <label class="m-label" for="feat-branch">默认分支</label>
                  <input type="text" id="feat-branch" placeholder="${escapeHtml(initialMainBranch)}" value="${escapeHtml(isEdit ? (existingFeat.branch || initialMainBranch) : initialMainBranch)}" />
                </div>
                <div class="m-field">
                  <label class="m-label" for="feat-status">需求状态</label>
                  <select id="feat-status">
                    <option value="working" ${selectedStatus === 'working' ? 'selected' : ''}>进行中</option>
                    <option value="needs-you" ${selectedStatus === 'needs-you' ? 'selected' : ''}>待处理</option>
                    <option value="parked" ${selectedStatus === 'parked' ? 'selected' : ''}>已休眠</option>
                  </select>
                </div>
              </div>
              <div class="m-field">
                <label class="m-label" for="feat-ws">关联项目</label>
                <select id="feat-ws">
                  <option value="">暂不指定</option>
                  ${wsList.map(w => `<option value="${escapeHtml(w.workspaceId)}" ${w.workspaceId === selectedWsId ? 'selected' : ''}>${escapeHtml(titleOf(w))}</option>`).join('')}
                </select>
              </div>
              <div class="m-field">
                <label class="m-label" for="feat-goal">目标说明（选填）</label>
                <textarea id="feat-goal" placeholder="描述需求背景或核心目标">${escapeHtml(isEdit ? (existingFeat.brief?.goal || '') : '')}</textarea>
              </div>
              ${!isEdit ? `
                <label class="m-checkbox-row" id="feat-auto-wt-wrap">
                  <input type="checkbox" id="feat-auto-wt" ${initialIsGit ? 'checked' : 'disabled'} />
                  <span id="feat-auto-wt-text">${initialIsGit ? '同时为该需求创建一个工作树' : '当前项目根目录无 .git，不支持创建工作树'}</span>
                </label>
              ` : ''}
            </div>
            <div class="m-foot">
              <button type="button" class="harbor-btn" data-variant="ghost" id="m-cancel">取消</button>
              <button type="button" class="harbor-btn" data-variant="primary" id="m-submit">${isEdit ? '保存修改' : '创建需求'}</button>
            </div>
          </div>
        `);

        const branchInput = el.querySelector('#feat-branch');
        let branchEditedManually = false;
        branchInput?.addEventListener('input', () => {
          branchEditedManually = true;
        });

        el.querySelector('#feat-ws')?.addEventListener('change', (e) => {
          const targetWs = findWorkspaceById(e.target.value);
          const mainBr = getDefaultBranchForWorkspace(targetWs);
          if (branchInput && !branchEditedManually) {
            branchInput.value = mainBr;
            branchInput.placeholder = mainBr;
          }
          const autoWtCheckbox = el.querySelector('#feat-auto-wt');
          const autoWtText = el.querySelector('#feat-auto-wt-text');
          if (autoWtCheckbox && autoWtText) {
            const canUseWt = isGitWorkspace(targetWs);
            autoWtCheckbox.disabled = !canUseWt;
            autoWtCheckbox.checked = canUseWt;
            autoWtText.textContent = canUseWt
              ? '同时为该需求创建一个工作树'
              : '当前项目根目录无 .git，不支持创建工作树';
          }
        });

        function submit() {
          const name = el.querySelector('#feat-name')?.value?.trim();
          const wsId = el.querySelector('#feat-ws')?.value || '';
          const targetWs = findWorkspaceById(wsId);
          const mainBr = getDefaultBranchForWorkspace(targetWs);
          const branch = el.querySelector('#feat-branch')?.value?.trim() || mainBr;
          const status = el.querySelector('#feat-status')?.value || 'working';
          const goal = el.querySelector('#feat-goal')?.value?.trim() || '';

          if (!name) {
            el.querySelector('#feat-name')?.focus();
            showToast('请填写需求名称');
            return;
          }

          if (isEdit) {
            existingFeat.name = name;
            existingFeat.branch = branch;
            existingFeat.status = status;
            existingFeat.workspaceIds = wsId ? [wsId] : [];
            existingFeat.brief = {
              ...(existingFeat.brief || { criteria: [] }),
              goal
            };
            showToast(`已更新需求「${name}」`);
          } else {
            const newId = 'feat-' + Date.now().toString(36);
            const newFeat = {
              id: newId,
              name,
              branch,
              status,
              workspaceIds: wsId ? [wsId] : [],
              brief: { goal: goal || name, criteria: [] },
              decisions: []
            };
            state.features.unshift(newFeat);
            state.expandedFeatures[newId] = true;

            const autoWt = el.querySelector('#feat-auto-wt')?.checked;
            if (autoWt && isGitWorkspace(targetWs)) {
              const wtId = 'wt-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
              state.worktrees.unshift({
                id: wtId,
                name: `${name}工作树`,
                branch,
                path: targetWs?.path || '',
                workspaceId: wsId,
                featureId: newId,
                status: 'clean',
                note: '',
                sessionIds: [],
                updatedAt: new Date().toISOString().slice(0, 10)
              });
              state.activeWorktreeId = wtId;
            }
            showToast(`已创建需求「${name}」`);
          }

          persist();
          closeModal();
          render();
        }

        el.querySelector('#m-close')?.addEventListener('click', closeModal);
        el.querySelector('#m-cancel')?.addEventListener('click', closeModal);
        el.querySelector('#m-submit')?.addEventListener('click', submit);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
            e.preventDefault();
            submit();
          }
        });
      }

      /* 3. 删除工作树确认弹窗 */
      function openDeleteWorktreeConfirm(wt) {
        const el = mountModal(`
          <div class="m-card">
            <div class="m-head">
              <span>删除工作树</span>
              <button type="button" class="harbor-icon-btn" id="m-close" title="关闭" aria-label="关闭">${ICONS.close}</button>
            </div>
            <div class="m-body">
              <div style="font-size:13px; line-height:1.6;">
                确定要删除工作树「<strong>${escapeHtml(wt.name)}</strong>」吗？此操作仅移除工作台记录，不会删除本地代码文件。
              </div>
            </div>
            <div class="m-foot">
              <button type="button" class="harbor-btn" id="m-cancel">取消</button>
              <button type="button" class="harbor-btn" data-variant="danger" id="m-confirm">确认删除</button>
            </div>
          </div>
        `);

        el.querySelector('#m-close')?.addEventListener('click', closeModal);
        el.querySelector('#m-cancel')?.addEventListener('click', closeModal);
        el.querySelector('#m-confirm')?.addEventListener('click', () => {
          state.worktrees = state.worktrees.filter(item => item.id !== wt.id);
          if (state.activeWorktreeId === wt.id) state.activeWorktreeId = '';
          persist();
          closeModal();
          render();
          showToast(`已删除工作树「${wt.name}」`);
        });
      }

      /* 4. 删除需求确认弹窗 */
      function openDeleteFeatureConfirm(feat) {
        const linkedCount = getWorktreesForFeature(feat).length;
        const el = mountModal(`
          <div class="m-card">
            <div class="m-head">
              <span>删除需求</span>
              <button type="button" class="harbor-icon-btn" id="m-close" title="关闭" aria-label="关闭">${ICONS.close}</button>
            </div>
            <div class="m-body">
              <div style="font-size:13px; line-height:1.6;">
                确定要删除需求「<strong>${escapeHtml(feat.name)}</strong>」吗？
              </div>
              ${linkedCount > 0 ? `
                <label class="m-checkbox-row">
                  <input type="checkbox" id="del-linked-wt" />
                  <span>同时移除关联的 ${linkedCount} 个工作树记录（不勾选则保留在项目视图中）</span>
                </label>
              ` : ''}
            </div>
            <div class="m-foot">
              <button type="button" class="harbor-btn" id="m-cancel">取消</button>
              <button type="button" class="harbor-btn" data-variant="danger" id="m-confirm">确认删除</button>
            </div>
          </div>
        `);

        el.querySelector('#m-close')?.addEventListener('click', closeModal);
        el.querySelector('#m-cancel')?.addEventListener('click', closeModal);
        el.querySelector('#m-confirm')?.addEventListener('click', () => {
          const removeLinked = el.querySelector('#del-linked-wt')?.checked;
          state.features = state.features.filter(item => item.id !== feat.id);
          if (removeLinked) {
            state.worktrees = state.worktrees.filter(wt => wt.featureId !== feat.id);
          } else {
            state.worktrees.forEach(wt => {
              if (wt.featureId === feat.id) wt.featureId = '';
            });
          }
          if (currentHubFeatureId === feat.id) closeHubDrawer();
          persist();
          closeModal();
          render();
          showToast(`已删除需求「${feat.name}」`);
        });
      }

      function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function closeActionMenu() {
        if (menuEl) {
          menuEl.remove();
          menuEl = undefined;
        }
        if (menuAnchorRow) {
          menuAnchorRow.removeAttribute('data-menu-open');
          menuAnchorRow = null;
        }
        menuAnchorBtn = null;
      }

      function openActionMenu(triggerBtn, rowEl, items) {
        if (menuEl && menuAnchorBtn === triggerBtn) {
          closeActionMenu();
          return;
        }
        closeActionMenu();

        menuAnchorBtn = triggerBtn;
        menuAnchorRow = rowEl;
        rowEl?.setAttribute('data-menu-open', 'true');

        menuEl = document.createElement('div');
        menuEl.id = MENU_ID;
        menuEl.setAttribute('role', 'menu');

        items.forEach(item => {
          if (item.type === 'sep') {
            const sep = document.createElement('div');
            sep.className = 'harbor-menu-sep';
            menuEl.appendChild(sep);
            return;
          }
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'harbor-menu-item';
          btn.setAttribute('role', 'menuitem');
          if (item.danger) btn.setAttribute('data-danger', 'true');
          btn.innerHTML = `${item.icon ? `<span class="harbor-menu-item-icon">${item.icon}</span>` : ''}<span>${escapeHtml(item.label)}</span>`;
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeActionMenu();
            item.onClick?.();
          });
          menuEl.appendChild(btn);
        });

        document.body.appendChild(menuEl);

        // 智能定位：默认贴在按钮下方右对齐，超出底部则自动向上翻折
        const rect = triggerBtn.getBoundingClientRect();
        const menuRect = menuEl.getBoundingClientRect();
        let left = rect.right - menuRect.width;
        if (left < 8) left = 8;
        if (left + menuRect.width > window.innerWidth - 8) {
          left = Math.max(8, window.innerWidth - menuRect.width - 8);
        }
        let top = rect.bottom + 4;
        if (top + menuRect.height > window.innerHeight - 8) {
          top = Math.max(8, rect.top - menuRect.height - 4);
        }
        menuEl.style.left = `${Math.round(left)}px`;
        menuEl.style.top = `${Math.round(top)}px`;
      }

      function onDocumentClick(e) {
        if (!menuEl) return;
        if (menuEl.contains(e.target)) return;
        if (menuAnchorBtn && menuAnchorBtn.contains(e.target)) return;
        closeActionMenu();
      }

      function onKeyDown(e) {
        if (e.key === 'Escape') {
          if (menuEl) closeActionMenu();
          else if (modal) closeModal();
          else if (hubDrawer?.getAttribute('data-open') === 'true') closeHubDrawer();
        }
      }

      /* --------------------------- Lifecycle --------------------------- */

      function schedule() {
        if (timer) return;
        timer = window.setTimeout(() => {
          timer = undefined;
          render();
        }, 80);
      }

      function start() {
        render();

        const un1 = workspaces?.list?.subscribe?.(schedule);
        const un2 = sessions?.list?.subscribe?.(schedule);
        window.addEventListener('keydown', onKeyDown);
        document.addEventListener('mousedown', onDocumentClick, true);
        window.addEventListener('scroll', closeActionMenu, true);

        observer = new MutationObserver(() => {
          if (!root || !root.isConnected) {
            render();
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
          if (timer) window.clearTimeout(timer);
          if (toastTimer) window.clearTimeout(toastTimer);
          un1?.();
          un2?.();
          window.removeEventListener('keydown', onKeyDown);
          document.removeEventListener('mousedown', onDocumentClick, true);
          window.removeEventListener('scroll', closeActionMenu, true);
          observer?.disconnect();

          const nativeTree = findNativeTree();
          if (nativeTree) {
            nativeTree.style.display = cachedNativeDisplay || '';
          }

          closeActionMenu();
          root?.remove();
          hubDrawer?.remove();
          toastEl?.remove();
          closeModal();
          document.getElementById(STYLE_ID)?.remove();
        };
      }

      return { start };
    }

    /* ------------------------------------------------------------------ *
     * Plugin apply
     * ------------------------------------------------------------------ */

    function apply(ctx) {
      const runtime = createRuntime(ctx);
      ctx.effect(() => runtime.start(), 'dsh-harbor');
    }

    exports.apply = apply;
    exports.inject = ['workspaces', 'sessions', 'uiWorkspace', 'locale'];
    return module.exports;
  }
});
