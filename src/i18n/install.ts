export interface InstallCopy {
  eyebrow: string;
  heading: string;
  subheading: string;
  releaseNote: string;
  tabs: {
    linux: string;
    macos: string;
  };
  copyLabel: string;
  copiedLabel: string;
  linux: {
    aurTitle: string;
    aurBadge: string;
    aurDescription: string;
    paruLabel: string;
    yayLabel: string;
    appImageTitle: string;
    appImageBadge: string;
    appImageDescription: string;
    appImageArch: string;
    appImageCmdLabel: string;
    appImageCta: string;
    tarballTitle: string;
    tarballBadge: string;
    tarballDescription: string;
    tarballCmdLabel: string;
    tarballCta: string;
    runtimeNote: string;
  };
  macos: {
    dmgTitle: string;
    dmgBadge: string;
    dmgDescription: string;
    arm64Label: string;
    x86Label: string;
    xattrCmdLabel: string;
    gatekeeperNote: string;
    title: string;
    badge: string;
    description: string;
    prereqTitle: string;
    prereqs: Array<{ name: string; detail: string }>;
    xcodeCmdLabel: string;
    cloneCmdLabel: string;
    cta: string;
  };
}

export const installCopy: Record<'en' | 'zh', InstallCopy> = {
  en: {
    eyebrow: 'Download & Install',
    heading: 'Install Omawarden App',
    subheading:
      'Choose your platform. Linux ships pre-built v0.8.0 packages and AUR recipes; macOS 14+ ships native .dmg installers for Apple Silicon and Intel.',
    releaseNote: 'Latest release: v0.8.0',
    tabs: {
      linux: 'Linux',
      macos: 'macOS',
    },
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    linux: {
      aurTitle: 'Arch Linux / Omarchy (AUR)',
      aurBadge: 'Recommended',
      aurDescription:
        'Install omawarden-app-bin with your AUR helper (or omawarden-app-git-bin for dev builds). Pulls in Omawarden Engine and Omawarden CLI (omawarden-bin) plus GTK 4 runtime dependencies.',
      paruLabel: 'paru',
      yayLabel: 'yay',
      appImageTitle: 'AppImage (Portable)',
      appImageBadge: 'v0.8.0',
      appImageDescription:
        'Self-contained portable binary for x86_64 and aarch64 Linux distributions. Download, chmod +x, and run.',
      appImageArch: 'Architectures: x86_64 · aarch64',
      appImageCmdLabel: 'Run AppImage',
      appImageCta: 'Download AppImage on GitHub Releases',
      tarballTitle: 'Release Tarball (.tar.gz)',
      tarballBadge: 'v0.8.0',
      tarballDescription:
        'Standalone .tar.gz archive containing the Omawarden binary and bundled Polkit policy for Quick Unlock.',
      tarballCmdLabel: 'Extract & run',
      tarballCta: 'Download .tar.gz on GitHub Releases',
      runtimeNote:
        'Linux runtime uses GTK 4, libsecret (Secret Service), wl-clipboard, and optional polkit / libfido2.',
    },
    macos: {
      dmgTitle: 'Disk Image (.dmg) · macOS 14+',
      dmgBadge: 'v0.8.0 · Recommended',
      dmgDescription:
        'Self-contained Omawarden.app with the pinned Omawarden Engine daemon bundled inside. Open the .dmg, drag Omawarden.app to Applications, and run natively on AppKit with macOS Keychain and Touch ID Quick Unlock.',
      arm64Label: 'Download .dmg (Apple Silicon · arm64)',
      x86Label: 'Download .dmg (Intel · x86_64)',
      xattrCmdLabel: 'First-launch Gatekeeper clearance (ad-hoc signed)',
      gatekeeperNote:
        'GitHub Releases are ad-hoc signed (--sign -). Clear the quarantine flag once after copying to /Applications; updating ad-hoc builds may re-prompt for login Keychain access.',
      title: 'Build from source (macOS 14+)',
      badge: 'Optional',
      description:
        'Prefer building locally or signing with your own Apple Development identity? Build directly from source.',
      prereqTitle: 'Build prerequisites',
      prereqs: [
        { name: 'Rust 1.99.1', detail: 'Pinned by rust-toolchain.toml' },
        { name: 'nsh 0.12.0', detail: 'Native Shell CLI' },
        { name: 'Xcode CLT', detail: 'xcode-select --install' },
      ],
      xcodeCmdLabel: 'Install Xcode Command Line Tools',
      cloneCmdLabel: 'Clone repository',
      cta: 'View full macOS build prerequisites',
    },
  },
  zh: {
    eyebrow: '下载与安装',
    heading: '安装 Omawarden App',
    subheading:
      '选择你的操作系统。Linux 提供 v0.8.0 预编译包与 AUR 安装方式；macOS 14+ 提供 Apple Silicon 与 Intel 原生 .dmg 安装包。',
    releaseNote: '最新版本：v0.8.0',
    tabs: {
      linux: 'Linux',
      macos: 'macOS',
    },
    copyLabel: '复制',
    copiedLabel: '已复制',
    linux: {
      aurTitle: 'Arch Linux / Omarchy (AUR)',
      aurBadge: '推荐',
      aurDescription:
        '通过 AUR 助手安装稳定版 omawarden-app-bin（或 dev 通道 omawarden-app-git-bin），自动关联 Omawarden Engine 与 Omawarden CLI（omawarden-bin）及 GTK 4 运行时依赖。',
      paruLabel: 'paru',
      yayLabel: 'yay',
      appImageTitle: 'AppImage（便携版）',
      appImageBadge: 'v0.8.0',
      appImageDescription:
        '适用于 x86_64 与 aarch64 架构的独立便携二进制文件，下载后赋予可执行权限即可运行。',
      appImageArch: '支持架构：x86_64 · aarch64',
      appImageCmdLabel: '运行 AppImage',
      appImageCta: '前往 GitHub Releases 下载 AppImage',
      tarballTitle: '发行版压缩包 (.tar.gz)',
      tarballBadge: 'v0.8.0',
      tarballDescription:
        '包含 Omawarden 可执行文件与 Quick Unlock 所需 Polkit 策略文件的独立 .tar.gz 归档包。',
      tarballCmdLabel: '解压并运行',
      tarballCta: '前往 GitHub Releases 下载 .tar.gz',
      runtimeNote:
        'Linux 运行时依赖 GTK 4、libsecret（Secret Service）、wl-clipboard，以及可选的 polkit / libfido2。',
    },
    macos: {
      dmgTitle: '磁盘映像 (.dmg) · macOS 14+',
      dmgBadge: 'v0.8.0 · 推荐',
      dmgDescription:
        '内置锁定版本 Omawarden Engine daemon 的独立 Omawarden.app。打开 .dmg 将应用拖入“应用程序”，即可原生运行于 AppKit 并使用 macOS Keychain 与 Touch ID Quick Unlock。',
      arm64Label: '下载 .dmg（Apple Silicon · arm64）',
      x86Label: '下载 .dmg（Intel · x86_64）',
      xattrCmdLabel: '首次打开移除隔离属性（ad-hoc 签名）',
      gatekeeperNote:
        '当前发行版采用 ad-hoc 签名（--sign -）。拖入 /Applications 后首次运行前请执行一次 xattr -cr；更新 ad-hoc 版本时系统可能再次提示 Keychain 访问授权。',
      title: '从源码构建 (macOS 14+)',
      badge: '可选',
      description:
        '如需本地构建或使用自有 Apple Development 证书签名以保持 Keychain ACL 持久授权，可从源码构建。',
      prereqTitle: '构建前置条件',
      prereqs: [
        { name: 'Rust 1.99.1', detail: '由 rust-toolchain.toml 锁定版本' },
        { name: 'nsh 0.12.0', detail: 'Native Shell CLI 工具' },
        { name: 'Xcode CLT', detail: 'xcode-select --install' },
      ],
      xcodeCmdLabel: '安装 Xcode 命令行工具',
      cloneCmdLabel: '克隆代码仓库',
      cta: '查看完整 macOS 构建说明与前置条件',
    },
  },
};
