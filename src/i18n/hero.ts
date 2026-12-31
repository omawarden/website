export type Locale = 'en' | 'zh';

export interface HeroCopy {
  badge: string;
  title: string;
  tagline: string;
  subtitle: string;
  ctaInstall: string;
  ctaGithub: string;
  alphaLabel: string;
  alphaBody: string;
  previewGuideText: string;
  previewGuideDismiss: string;
  preview: {
    windowTitle: string;
    sidebarToggleLabel: string;
    searchPlaceholder: string;
    vaultsHeading: string;
    foldersHeading: string;
    vaultItemsHeading: string;
    engineStatus: string;
    daemonVersion: string;
    vaultViews: { id: string; label: string; count: number; icon: 'layers' | 'star' | 'trash' }[];
    folders: { id: string; label: string; count: number }[];
    tabs: { id: string; label: string; count: number }[];
    footerActions: { id: string; label: string; shortcut: string; icon: 'zap' | 'key' | 'refresh' | 'lock' | 'settings' }[];
    labels: {
      username: string;
      password: string;
      totp: string;
      uri: string;
      keyType: string;
      fingerprint: string;
      agentStatus: string;
      publicKey: string;
      exportPath: string;
      reveal: string;
      hide: string;
      expiresIn: string;
      itemTypeLogin: string;
      itemTypeCard: string;
      itemTypeIdentity: string;
      itemTypeNote: string;
      itemTypeSsh: string;
      cardholderName: string;
      brand: string;
      cardNumber: string;
      expiration: string;
      fullName: string;
      email: string;
      company: string;
      notes: string;
    };
  };
}

export const HERO_COPY: Record<Locale, HeroCopy> = {
  en: {
    badge: 'v0.8.0 · Early-stage / Alpha',
    title: 'Omawarden App',
    tagline: 'Zero-knowledge Bitwarden desktop client, built in Rust.',
    subtitle:
      'A native GTK 4 and AppKit desktop client powered in-process by the pure-Rust Omawarden Engine — sharing one standalone daemon with Omawarden CLI and Overlay.',
    ctaInstall: 'Download / Install',
    ctaGithub: 'View on GitHub',
    alphaLabel: 'Early-stage / Alpha',
    alphaBody:
      'Under active development (v0.8.0). APIs, storage formats, and UI may change without notice. Keep independent backups and do not use it as the sole copy of critical credentials.',
    previewGuideText: 'Interactive preview — click items or tabs to explore',
    previewGuideDismiss: 'Dismiss interactive preview guide',
    preview: {
      windowTitle: 'Omawarden',
      sidebarToggleLabel: 'Toggle navigation sidebar',
      searchPlaceholder: 'Search vault...',
      vaultsHeading: 'Vaults',
      foldersHeading: 'Folders',
      vaultItemsHeading: 'Vault Items',
      engineStatus: 'Engine 0.22.0',
      daemonVersion: 'Synced Today',
      vaultViews: [
        { id: 'all', label: 'All Items', count: 6, icon: 'layers' },
        { id: 'favorites', label: 'Favorites', count: 2, icon: 'star' },
        { id: 'trash', label: 'Trash', count: 0, icon: 'trash' },
      ],
      folders: [
        { id: 'infra', label: 'infra', count: 3 },
        { id: 'personal', label: 'personal', count: 3 },
      ],
      tabs: [
        { id: 'all', label: 'All', count: 6 },
        { id: 'login', label: 'Logins', count: 2 },
        { id: 'card', label: 'Cards', count: 1 },
        { id: 'identity', label: 'Identities', count: 1 },
        { id: 'note', label: 'Secure Notes', count: 1 },
        { id: 'ssh', label: 'SSH Keys', count: 1 },
      ],
      footerActions: [
        { id: 'actions', label: 'Actions', shortcut: 'Ctrl+K', icon: 'zap' },
        { id: 'generate', label: 'Generate', shortcut: 'Ctrl+G', icon: 'key' },
        { id: 'sync', label: 'Sync', shortcut: 'Ctrl+R', icon: 'refresh' },
        { id: 'lock', label: 'Lock', shortcut: 'Ctrl+L', icon: 'lock' },
        { id: 'settings', label: 'Settings', shortcut: 'Ctrl+,', icon: 'settings' },
      ],
      labels: {
        username: 'Username',
        password: 'Password',
        totp: 'Live TOTP',
        uri: 'Login URI',
        keyType: 'Key Type',
        fingerprint: 'Fingerprint',
        agentStatus: 'SSH Agent',
        publicKey: 'Public Key',
        exportPath: 'Export Target',
        reveal: 'Reveal',
        hide: 'Hide',
        expiresIn: 'Refreshes in',
        itemTypeLogin: 'Login',
        itemTypeCard: 'Card',
        itemTypeIdentity: 'Identity',
        itemTypeNote: 'Secure Note',
        itemTypeSsh: 'SSH Key',
        cardholderName: 'Cardholder Name',
        brand: 'Brand',
        cardNumber: 'Number',
        expiration: 'Expiration',
        fullName: 'Full Name',
        email: 'Email',
        company: 'Company',
        notes: 'Notes',
      },
    },
  },
  zh: {
    badge: 'v0.8.0 · 早期阶段 / Alpha',
    title: 'Omawarden App',
    tagline: '零知识 Bitwarden 桌面客户端，纯 Rust 引擎驱动。',
    subtitle:
      '原生 GTK 4 与 AppKit 桌面客户端，进程内直连纯 Rust 构建的 Omawarden Engine，并与 Omawarden CLI 及 Overlay 共享同一个独立本地守护进程。',
    ctaInstall: '下载与安装',
    ctaGithub: '查看 GitHub',
    alphaLabel: '早期阶段 / Alpha',
    alphaBody:
      '当前处于活跃开发期 (v0.8.0)，API、存储格式与界面可能随时变更。请保留独立备份，切勿将其作为重要凭据的唯一存储副本。',
    previewGuideText: '可交互预览 — 点击条目或分类标签体验',
    previewGuideDismiss: '关闭交互引导提示',
    preview: {
      windowTitle: 'Omawarden',
      sidebarToggleLabel: '切换导航侧边栏',
      searchPlaceholder: 'Search vault...',
      vaultsHeading: 'Vaults',
      foldersHeading: 'Folders',
      vaultItemsHeading: 'Vault Items',
      engineStatus: 'Engine 0.22.0',
      daemonVersion: 'Synced Today',
      vaultViews: [
        { id: 'all', label: 'All Items', count: 6, icon: 'layers' },
        { id: 'favorites', label: 'Favorites', count: 2, icon: 'star' },
        { id: 'trash', label: 'Trash', count: 0, icon: 'trash' },
      ],
      folders: [
        { id: 'infra', label: 'infra', count: 3 },
        { id: 'personal', label: 'personal', count: 3 },
      ],
      tabs: [
        { id: 'all', label: 'All', count: 6 },
        { id: 'login', label: 'Logins', count: 2 },
        { id: 'card', label: 'Cards', count: 1 },
        { id: 'identity', label: 'Identities', count: 1 },
        { id: 'note', label: 'Secure Notes', count: 1 },
        { id: 'ssh', label: 'SSH Keys', count: 1 },
      ],
      footerActions: [
        { id: 'actions', label: 'Actions', shortcut: 'Ctrl+K', icon: 'zap' },
        { id: 'generate', label: 'Generate', shortcut: 'Ctrl+G', icon: 'key' },
        { id: 'sync', label: 'Sync', shortcut: 'Ctrl+R', icon: 'refresh' },
        { id: 'lock', label: 'Lock', shortcut: 'Ctrl+L', icon: 'lock' },
        { id: 'settings', label: 'Settings', shortcut: 'Ctrl+,', icon: 'settings' },
      ],
      labels: {
        username: '用户名',
        password: '密码',
        totp: '实时 TOTP',
        uri: 'Login URI',
        keyType: '密钥类型',
        fingerprint: '指纹',
        agentStatus: 'SSH Agent 状态',
        publicKey: '公钥',
        exportPath: '导出路径',
        reveal: '显示',
        hide: '隐藏',
        expiresIn: '刷新倒计时',
        itemTypeLogin: '登录凭据',
        itemTypeCard: '银行卡',
        itemTypeIdentity: '身份信息',
        itemTypeNote: '安全笔记',
        itemTypeSsh: 'SSH 密钥',
        cardholderName: '持卡人',
        brand: '发卡组织',
        cardNumber: '卡号',
        expiration: '有效期',
        fullName: '姓名',
        email: '邮箱',
        company: '公司',
        notes: '笔记内容',
      },
    },
  },
};
