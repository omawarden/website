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
      'Choose your platform. Linux ships pre-built v0.7.0 packages and AUR recipes; macOS builds cleanly from source on macOS 14+.',
    releaseNote: 'Latest release: v0.7.0',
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
        'Install omawarden-app-git-bin with your AUR helper. Pulls in Omawarden Engine and Omawarden CLI (omawarden-bin) plus GTK 4 runtime dependencies.',
      paruLabel: 'paru',
      yayLabel: 'yay',
      appImageTitle: 'AppImage (Portable)',
      appImageBadge: 'v0.7.0',
      appImageDescription:
        'Self-contained portable binary for x86_64 and aarch64 Linux distributions. Download, chmod +x, and run.',
      appImageArch: 'Architectures: x86_64 · aarch64',
      appImageCmdLabel: 'Run AppImage',
      appImageCta: 'Download AppImage on GitHub Releases',
      tarballTitle: 'Release Tarball (.tar.gz)',
      tarballBadge: 'v0.7.0',
      tarballDescription:
        'Standalone .tar.gz archive containing the Omawarden binary and bundled Polkit policy for Quick Unlock.',
      tarballCmdLabel: 'Extract & run',
      tarballCta: 'Download .tar.gz on GitHub Releases',
      runtimeNote:
        'Linux runtime uses GTK 4, libsecret (Secret Service), wl-clipboard, and optional polkit / libfido2.',
    },
    macos: {
      title: 'Build from source (macOS 14+)',
      badge: 'Source Build',
      description:
        'Pre-built .dmg installers are not yet published for v0.7.0. Omawarden App runs natively on AppKit using macOS Keychain and system pasteboard when built from source.',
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
      '选择你的操作系统。Linux 提供 v0.7.0 预编译包与 AUR 安装方式；macOS 14+ 请从源码构建（暂未提供 .dmg 安装包）。',
    releaseNote: '最新版本：v0.7.0',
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
        '通过 AUR 助手安装 omawarden-app-git-bin，自动关联 Omawarden Engine 与 Omawarden CLI（omawarden-bin）及 GTK 4 运行时依赖。',
      paruLabel: 'paru',
      yayLabel: 'yay',
      appImageTitle: 'AppImage（便携版）',
      appImageBadge: 'v0.7.0',
      appImageDescription:
        '适用于 x86_64 与 aarch64 架构的独立便携二进制文件，下载后赋予可执行权限即可运行。',
      appImageArch: '支持架构：x86_64 · aarch64',
      appImageCmdLabel: '运行 AppImage',
      appImageCta: '前往 GitHub Releases 下载 AppImage',
      tarballTitle: '发行版压缩包 (.tar.gz)',
      tarballBadge: 'v0.7.0',
      tarballDescription:
        '包含 Omawarden 可执行文件与 Quick Unlock 所需 Polkit 策略文件的独立 .tar.gz 归档包。',
      tarballCmdLabel: '解压并运行',
      tarballCta: '前往 GitHub Releases 下载 .tar.gz',
      runtimeNote:
        'Linux 运行时依赖 GTK 4、libsecret（Secret Service）、wl-clipboard，以及可选的 polkit / libfido2。',
    },
    macos: {
      title: '从源码构建 (macOS 14+)',
      badge: '源码构建',
      description:
        'v0.7.0 暂未发布预编译的 .dmg 安装包。从源码构建后，Omawarden App 将原生运行于 AppKit，并直接使用 macOS Keychain 与系统剪贴板。',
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
