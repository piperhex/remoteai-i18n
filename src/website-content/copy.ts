import { ru, ruHomeFaqs } from './copy-ru';
import ja from './ja/copy.json';
import jaHomeFaqs from './ja/faqs.json';
import { withEnglishFallback } from './fallback';
import type { Language } from './types';

const zh = {
  nav: { features: '探索功能', guide: '使用指南', download: '下载', github: 'GitHub', menu: '打开导航' },
  common: {
    learn: '了解更多',
    all: '探索全部功能',
    download: '下载 Remote AI',
    web: '打开网页版',
    start: '开始使用',
    next: '继续探索',
    steps: '如何开始',
    faq: '你可能想了解',
    source: '查看项目文档',
    screenshot: '产品界面 · 演示数据',
    diagram: '功能流程示意',
    back: '全部功能',
    audience: '适合谁使用',
    note: '使用前了解',
    skip: '跳到正文',
    home: '首页',
    markdown: '阅读文本版',
    contents: '本页内容',
  },
  home: {
    badge: '开源 AI 编程工作台',
    title: ['电脑上写代码', '手机上接着做'],
    description: '在 Agent Hub 里用 Codex、Claude 或 Gemini 开发项目。离开电脑后，仍能用手机或浏览器查看进度、确认权限、审查代码。',
    platforms: 'Windows · macOS · Linux',
    remoteLabel: '跨设备工作区',
    remoteTitle: '同一个项目，\n换个屏幕继续',
    remoteBody: '在手机或浏览器登录与电脑相同的云端账号，选择那台电脑，就能打开原对话。查看命令输出、补充要求，或在已编辑文件里逐行核对代码。',
    remoteNote: '任务在所选电脑上执行。请保持电脑在线并运行 Remote AI。',
    remoteLink: '了解连接方式',
    detailsTitle: '看看工作台里的每一步',
    detailsBody: '从选择编程助手到审查改动，再到查看账号额度和 Token 消耗。点击截图即可放大。',
    faqTitle: '常见问题',
    finalTitle: '从你的第一个项目开始',
    finalBody: '安装桌面端，选择编程助手，打开项目文件夹。',
  },
  features: {
    label: '功能一览',
    title: '探索 Remote AI 的功能',
    description: '从编程到远程连接，从模型管理到界面个性化。选择一项功能，了解它如何融入你的工作。',
    categories: {
      all: '全部功能',
      build: '编程与工具',
      connect: '连接与操作',
      manage: '账号与用量',
      personalize: '个性化',
    },
  },
  download: {
    label: '选择设备',
    title: '下载 Remote AI',
    description: '选择适合电脑的安装包。首次打开 Agent Hub 时，按提示安装并登录 Codex、Claude 或 Gemini。',
    latest: '前往最新版本',
    releases: '全部版本与更新记录',
    platform: '选择你的平台',
    available: '安装包与具体架构以发布页为准。',
    cards: [
      { name: 'Windows', detail: '根据系统类型选择 x64 或 ARM64 安装包。', packages: 'x64 / ARM64 · .exe / .msi' },
      { name: 'macOS', detail: 'M 系列芯片选 aarch64，Intel 芯片选 x64。', packages: 'Apple Silicon / Intel · .dmg' },
      { name: 'Linux', detail: '在 Debian 或 Ubuntu 上可选 .deb，也可用 AppImage。', packages: 'x64 · .deb / AppImage' },
    ],
    webTitle: '在手机或浏览器上继续',
    webBody: '让电脑保持在线并运行 Remote AI。在手机或浏览器登录相同的云端账号，选择这台电脑，即可继续原来的对话。',
    mobileLink: '查看移动端版本',
    mobileNote: 'Android 可安装 APK。iOS 提供未签名的应用包，需要自行签名和配置设备，也可直接使用网页版。',
    helpTitle: '第一次使用？跟着指南走。',
    helpBody: '了解安装、账号与模型配置，以及如何从浏览器连接电脑。',
    note: 'Remote AI 是独立开源项目，与 OpenAI 无隶属关系。模型账号、API 使用和相关费用由对应服务方提供及收取。',
  },
  guide: {
    label: '入门指南',
    title: '如何使用 Remote AI',
    description: '从安装到第一个任务，再到跨设备连接。这里是 Remote AI 的入门路线。',
    sections: [
      {
        title: '01 / 安装 Remote AI',
        body: '前往 GitHub Releases，选择适合操作系统和处理器架构的安装包。安装后打开 Agent Hub，按提示准备 Codex、Claude 或 Gemini。',
      },
      {
        title: '02 / 准备账号或 Provider',
        body: '登录所选助手的账号，或配置兼容的模型服务商。确认模型可用，并了解对应服务的额度和费用。',
      },
      {
        title: '03 / 开始第一个任务',
        body: '在 Agent Hub 里选择项目，描述希望完成的目标。可以附上图片或引用文件，再查看回复、命令结果和文件改动。',
      },
      {
        title: '04 / 从另一块屏幕继续',
        body: '让电脑保持在线并运行 Remote AI。在网页或移动端登录相同云端账号，选择目标电脑，继续已有对话。',
      },
    ],
    factsTitle: '认识 Remote AI',
    facts: [
      ['产品名称', 'Remote AI（原 Codex Switch）'],
      ['产品定位', '支持 Codex、Claude 和 Gemini 的开源 AI 编程工作台'],
      ['桌面平台', 'Windows、macOS、Linux，具体架构以发布包为准'],
      ['远程入口', '网页版与移动端，连接运行 Remote AI 的电脑'],
      ['开源协议', 'Apache-2.0'],
      ['模型来源', '所选助手的账号或兼容的模型服务商'],
    ],
    troubleshooting: '遇到问题时',
    troubleshootingBody:
      '先检查当前电脑、账号与模型是否可用。远程连接时，确认两端登录相同云端账号，目标电脑在线。仍有问题，可以查阅仓库文档或提交包含复现步骤的 Issue。',
  },
  footer: {
    description: '在电脑上开发，在手机和浏览器里继续。',
    product: '产品',
    resources: '资源',
    community: '社区',
    releases: '更新记录',
    issues: '问题反馈',
    license: '开源协议',
    disclaimer: '独立开源项目，与 OpenAI 无隶属关系。',
    communityText: 'QQ 技术交流群：972062132',
    text: '产品文本资料',
  },
};

export type SiteCopy = typeof zh;

const en: typeof zh = {
  nav: { features: 'Features', guide: 'Guide', download: 'Download', github: 'GitHub', menu: 'Open navigation' },
  common: {
    learn: 'Explore feature',
    all: 'Explore all features',
    download: 'Get Remote AI',
    web: 'Open web app',
    start: 'Get started',
    next: 'Keep exploring',
    steps: 'Getting started',
    faq: 'A few useful answers',
    source: 'Read project documentation',
    screenshot: 'Product interface · Demo data',
    diagram: 'Illustrated workflow',
    back: 'All features',
    audience: 'Who it is for',
    note: 'Before you begin',
    skip: 'Skip to content',
    home: 'Home',
    markdown: 'Read as text',
    contents: 'On this page',
  },
  home: {
    badge: 'Open-source AI coding workspace',
    title: ['Code at your desk.', 'Continue anywhere.'],
    description:
      'Use Codex, Claude or Gemini in Agent Hub. Check progress, approve requests and review code ' +
      'from your phone or browser while your computer runs the task.',
    platforms: 'Windows · macOS · Linux',
    remoteLabel: 'Connected workspaces',
    remoteTitle: 'One project, any screen',
    remoteBody:
      'Sign in with the same cloud account on your phone or in a browser. Select your computer and ' +
      'reopen the chat to check command output, refine the task or review changes line by line.',
    remoteNote: 'Tasks run on the selected computer. Keep it online with Remote AI running.',
    remoteLink: 'How to connect',
    detailsTitle: 'Inside the workspace',
    detailsBody:
      'Choose an assistant, review a diff or check account quotas and token usage. Select a ' +
      'screenshot to enlarge it.',
    faqTitle: 'Frequently asked questions',
    finalTitle: 'Start with your project',
    finalBody: 'Install the desktop app, choose an assistant and open a project folder.',
  },
  features: {
    label: 'Feature catalog',
    title: 'Explore Remote AI features',
    description:
      'From coding to remote access, model management to a personal look. Explore how ' +
      'each feature fits into your work.',
    categories: {
      all: 'All features',
      build: 'Build & extend',
      connect: 'Connect & operate',
      manage: 'Accounts & usage',
      personalize: 'Personalize',
    },
  },
  download: {
    label: 'Choose your device',
    title: 'Download Remote AI',
    description:
      'Choose a desktop package. In Agent Hub, follow the prompts to install and sign in to ' +
      'Codex, Claude or Gemini.',
    latest: 'View latest release',
    releases: 'All releases & changelog',
    platform: 'Choose your platform',
    available: 'Check the release page for available packages and architectures.',
    cards: [
      { name: 'Windows', detail: 'Pick x64 or ARM64 to match your system.', packages: 'x64 / ARM64 · .exe / .msi' },
      {
        name: 'macOS',
        detail: 'Choose aarch64 for Apple silicon or x64 for an Intel Mac.',
        packages: 'Apple Silicon / Intel · .dmg',
      },
      {
        name: 'Linux',
        detail: 'Use the .deb package on Debian or Ubuntu, or choose AppImage.',
        packages: 'x64 · .deb / AppImage',
      },
    ],
    webTitle: 'Continue on a phone or in a browser',
    webBody:
      'Keep your computer online with Remote AI running. Sign in with the same cloud account on your phone ' +
      'or in your browser, then select the computer to resume your chat.',
    mobileLink: 'View mobile releases',
    mobileNote:
      'Install the APK on Android. The iOS build requires signing and device provisioning. ' +
      'You can also use the web app on either platform.',
    helpTitle: 'First time here? Follow the guide.',
    helpBody: 'Learn how to install, prepare accounts and models, and connect from a browser.',
    note:
      'Remote AI is an independent open-source project, unaffiliated with OpenAI. Model ' +
      'access, API usage, and related charges come from the selected service.',
  },
  guide: {
    label: 'Quick start',
    title: 'Get started with Remote AI',
    description:
      'From installation to your first task and a connected second screen. Start your ' + 'Remote AI workflow here.',
    sections: [
      {
        title: '01 / Install Remote AI',
        body:
          'Visit GitHub Releases and choose a package for your operating system and ' +
          'processor. Open Agent Hub to set up Codex, Claude or Gemini.',
      },
      {
        title: '02 / Prepare an account or Provider',
        body:
          'Sign in to the selected assistant or add a compatible provider. ' +
          'Check model availability, quotas, and service charges.',
      },
      {
        title: '03 / Start your first task',
        body:
          'In Agent Hub, select a project, and describe your goal. Attach images or ' +
          'reference files, then follow replies, command results, and file changes.',
      },
      {
        title: '04 / Continue on another screen',
        body:
          'Keep the host online with Remote AI running. Sign into the same cloud account on ' +
          'the browser or mobile client, select the host, and continue the conversation.',
      },
    ],
    factsTitle: 'Meet Remote AI',
    facts: [
      ['Product', 'Remote AI, formerly Codex Switch'],
      ['Purpose', 'An open-source AI coding workspace for Codex, Claude and Gemini'],
      ['Desktop platforms', 'Windows, macOS, Linux; architectures depend on release assets'],
      ['Remote access', 'Browser and mobile clients connected to a computer running Remote AI'],
      ['License', 'Apache-2.0'],
      ['Model access', 'An account for your assistant or a compatible provider'],
    ],
    troubleshooting: 'If something needs a closer look',
    troubleshootingBody:
      'Check the selected computer, account, and model first. For remote work, confirm ' +
      'the same cloud account is signed in and the host is online. Read the repository ' +
      'docs or open an Issue with reproduction steps if needed.',
  },
  footer: {
    description: 'Code on your computer and pick up on your phone or in a browser.',
    product: 'Product',
    resources: 'Resources',
    community: 'Community',
    releases: 'Changelog',
    issues: 'Report an issue',
    license: 'License',
    disclaimer: 'An independent open-source project, unaffiliated with OpenAI.',
    communityText: 'QQ community: 972062132',
    text: 'Product text reference',
  },
};

// Russian copy lives in copy-ru.ts; anything it lacks falls back to English.
const russian = withEnglishFallback(ru, en, 'copy');
const localized = { zh, en, ru: russian, ja: withEnglishFallback(ja, en, 'ja.copy') };

export function copy(language: Language) {
  return localized[language];
}

export const homeFaqs = {
  zh: [
    {
      question: 'Remote AI 是什么？',
      answer:
        'Remote AI（原 Codex Switch）是支持 Codex、Claude 和 Gemini 的开源 AI 编程工作台。你可以在 Agent Hub 管理项目对话、检查命令和代码改动，' +
        '也能从手机或浏览器继续电脑上的任务。',
    },
    {
      question: '手机和网页版能独立运行项目吗？',
      answer:
        '任务在运行 Remote AI 的电脑上执行。让电脑保持在线，在手机或网页上登录相同的云端账号，再选择这台电脑。电脑休眠或退出应用后，远程连接会断开。',
    },
    {
      question: '可以用哪些编程助手？',
      answer:
        'Agent Hub 支持 Codex、Claude 和 Gemini。打开助手菜单，选择要使用的工具，按提示安装并登录。可用模型取决于账号和服务商设置。',
    },
    {
      question: '使用 Remote AI 需要付费吗？',
      answer:
        'Remote AI 以 Apache-2.0 协议开源，可免费下载。模型调用需要你自己的账号或兼容的 API 服务，额度和费用由对应服务商决定。',
    },
    {
      question: '支持哪些操作系统？',
      answer:
        '桌面端支持 Windows、macOS 和 Linux。安装包和处理器架构请以发布页为准。远程使用可通过手机或浏览器连接到桌面端。',
    },
    {
      question: '项目和凭据存在哪里？',
      answer:
        '项目文件保存在执行任务的电脑上，模型请求会发送给所选服务商。开启云同步后，完整凭据会发送至配置的服务器。请仅连接可信服务器，并妥善保管包含凭据的 .cs 备份。',
    },
  ],
  en: [
    {
      question: 'What is Remote AI?',
      answer:
        'Remote AI, formerly Codex Switch, is an open-source AI coding workspace for Codex, Claude and Gemini. ' +
        'Use Agent Hub to manage project chats, check commands and review code. Continue a task from your ' +
        'phone or browser.',
    },
    {
      question: 'Can the phone or web app run a project on its own?',
      answer:
        'Tasks run on a computer running Remote AI. Keep it online, sign in with the same cloud account on ' +
        'your phone or in a browser and select that computer. Sleep or quitting the app disconnects the ' +
        'session.',
    },
    {
      question: 'Which coding assistants can I use?',
      answer:
        'Agent Hub supports Codex, Claude and Gemini. Pick a tool from the assistant menu, then follow the ' +
        'prompts to install it and sign in. Available models depend on your account and provider settings.',
    },
    {
      question: 'Does Remote AI cost money?',
      answer:
        'Remote AI is free to download and open source under Apache-2.0. Bring your own account or compatible ' +
        'API service for model access. Your provider sets the quotas and fees.',
    },
    {
      question: 'Which operating systems are supported?',
      answer:
        'The desktop app supports Windows, macOS and Linux. See the releases for packages and processor ' +
        'architectures. Connect remotely from a phone or browser.',
    },
    {
      question: 'Where are projects and credentials stored?',
      answer:
        'Your files stay on the computer running the task. Model requests go to your chosen provider. Cloud ' +
        'sync sends full credentials to the configured server. Only use trusted servers and protect your .cs ' +
        'backups, which contain credentials.',
    },
  ],
  ru: ruHomeFaqs,
  ja: jaHomeFaqs,
};
homeFaqs.ru = withEnglishFallback(homeFaqs.ru, homeFaqs.en, 'homeFaqs');
