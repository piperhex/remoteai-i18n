import type { Feature } from './types';

export const workflowFeatures: Feature[] = [
  {
    slug: 'task-review',
    number: '12',
    category: 'build',
    image: 'web-review',
    imageAlt: {
      zh: '网页版 Agent Hub 的搜索测试结果与本轮修改的代码差异',
      en: 'Agent Hub in a browser with search test results and a diff of the current changes',
    },
    source: 'docs/task-review.md',
    related: ['codex-gui', 'remote-workspace', 'conversations'],
    zh: {
      title: '代码审查',
      headline: '逐行检查修改，\n再决定下一步',
      summary: '从对话打开已编辑文件，对比修改前后的代码。在手机或网页上，还能让电脑运行项目检查，把意见发回原对话。',
      audience: '适合需要核实 AI 修改范围、确认测试结果，或者在离开电脑后继续审查代码的开发者。',
      sections: [
        {
          title: '先看这轮对话改了什么',
          body: '助手完成任务后，对话会列出已编辑文件和增删行数。打开文件，结合原来的需求阅读代码。',
          points: ['切换统一视图和并排视图，逐行核对差异。', '区分本轮修改与整个工作区的变化。'],
        },
        {
          title: '在电脑上运行项目检查',
          body: '从手机或网页的已编辑文件进入验收结果。查看可用的检查命令，确认后在项目所在的电脑上运行。',
          points: ['支持可用的构建、代码检查和测试脚本。', '查看输出和退出状态。代码改变后，旧结果可能需要重新验证。'],
        },
        {
          title: '带着代码位置反馈',
          body: '发现遗漏时，可以在改动行上留言，把代码位置和具体要求一起发回原对话。需要恢复文件时，先查看影响范围。',
          points: ['说明预期行为，例如搜索应忽略首尾空格。', '恢复前核对将要修改的文件和冲突，再决定是否确认。'],
        },
      ],
      steps: ['打开项目的已有对话，找到已编辑文件。', '选择文件查看差异。', '在手机或网页上打开验收结果，核对检查命令后运行。'],
      note: '项目检查以电脑当前用户的权限运行。脚本可能下载依赖或修改文件，请先确认项目和命令可信。',
      faqs: [
        {
          question: '检查只针对这次对话的修改吗？',
          answer: '检查针对项目的当前工作区，其中可能包含其他对话尚未提交的修改。审查本轮修改时请同时留意工作区状态。',
        },
        {
          question: '关闭验收页面会停止检查吗？',
          answer: '已经启动的检查会在电脑上继续执行。同一项目一次可运行一项检查，最长 30 分钟。',
        },
      ],
    },
    en: {
      title: 'Code review',
      headline: 'Review changes\nline by line',
      summary: 'Compare edited files from a chat. On mobile and web, run project checks ' +
        'on your computer and send feedback to the same chat.',
      audience: 'For developers checking AI edits, verifying tests or reviewing code away from their desk.',
      sections: [
        {
          title: 'See what changed in this turn',
          body: 'When the assistant finishes, find the edited files and line counts in the conversation. ' +
            'Open a file to compare the changes with your original request.',
          points: ['Switch between unified and side-by-side diffs.', 'Compare this turn with the working tree.'],
        },
        {
          title: 'Run checks on the host',
          body: 'On mobile or web, open the review results from the edited files. Inspect the available commands ' +
            'before running them on the computer that holds the project.',
          points: [
            'Run available build, lint or test scripts.',
            'Check the output and exit status. Retest after edits.',
          ],
        },
        {
          title: 'Give feedback in context',
          body: 'Comment on a changed line to send its location and your instructions back to the original chat. ' +
            'Preview the impact before restoring files.',
          points: ['Describe your goal, such as trimming spaces.', 'Check affected files and conflicts first.'],
        },
      ],
      steps: [
        'Open a project conversation and find the edited files.',
        'Select a file to review the diff.',
        'On mobile or web, open the review results and inspect the command before running it.',
      ],
      note: 'Checks run with the permissions of the current computer user. Only run trusted scripts. ' +
        'They may download dependencies or modify files.',
      faqs: [
        {
          question: 'Do checks cover only this conversation?',
          answer: 'Checks cover your working tree, including uncommitted changes from other chats.',
        },
        {
          question: 'Does closing the review end a check?',
          answer: 'No. Each project can run one check at a time on the host for up to 30 minutes.',
        },
      ],
    },
  },
  {
    slug: 'discover',
    number: '13',
    category: 'build',
    image: 'discover',
    imageAlt: {
      zh: '桌面端发现页的笔记、表格、PPT 演示文稿、思维导图和画板入口',
      en: 'Desktop Discover with notes, spreadsheets, presentations, mind maps and drawing boards',
    },
    source: 'README.md',
    related: ['codex-gui', 'token-usage', 'conversations'],
    zh: {
      title: '发现工具',
      headline: '从项目笔记\n到演示文稿',
      summary: '在桌面端的「发现」里打开笔记、表格、PPT、思维导图和画板。把常用工具固定到导航栏，下次直接打开。',
      audience: '适合在开发过程中记录方案、整理测试数据、梳理模块关系，或准备项目演示的用户。',
      sections: [
        {
          title: '用笔记和表格整理信息',
          body: '需求讨论有了结论，可以在笔记里整理决策和待办。需要比较多条记录时，用表格按行列组织信息。',
          points: ['用笔记记录功能需求与未解决的问题。', '用表格整理测试条件、预期结果和实际表现。'],
        },
        {
          title: '用图形和演示文稿解释方案',
          body: '思维导图适合拆解任务和展示层级。用画板画出模块之间的连接，再把主要结论整理成 PPT 演示文稿。',
          points: ['从中心主题逐层整理思路。', '用画板表达流程或界面草图，用演示文稿说明方案。'],
        },
        {
          title: '固定常用工具',
          body: '「发现」也能打开会话管理、Token 汇总和日志诊断。把常用入口固定到桌面导航栏，减少来回切换。',
          points: ['点击卡片打开对应工具。', '点击卡片上的图钉，添加或移除导航栏入口。'],
        },
      ],
      steps: ['在桌面端打开「发现」。', '选择笔记、表格或其他工具。', '返回「发现」，将常用工具固定到导航栏。'],
      note: '不同客户端和版本提供的工具可能不同。截图展示桌面端的侧栏布局，顶部导航布局中的入口位置会有所变化。',
      faqs: [
        { question: '怎样快速打开笔记或画板？', answer: '在桌面端打开「发现」，点击工具卡片上的图钉。之后可以直接从导航栏打开。' },
        { question: '如何查看项目相关的用量？', answer: '选择「Token 汇总」查看已记录的消耗趋势。可查看的数据取决于本机的使用记录。' },
      ],
    },
    en: {
      title: 'Discover',
      headline: 'From project notes\nto presentations',
      summary: 'Open notes, spreadsheets, presentations, mind maps and drawing boards in Discover. ' +
        'Pin the tools you use most to the desktop navigation.',
      audience: 'For people capturing decisions, organizing test data, mapping modules or preparing a project demo.',
      sections: [
        {
          title: 'Organize decisions and test data',
          body: 'Save requirements and decisions in notes. Use a spreadsheet to compare results.',
          points: ['Document open questions and next steps.', 'Compare expected and actual test results.'],
        },
        {
          title: 'Explain the design visually',
          body: 'Map out a task, sketch connections on a board and put your conclusions in slides.',
          points: ['Organize topics into branches.', 'Sketch a workflow or screen, then present the design in slides.'],
        },
        {
          title: 'Pin the tools you use often',
          body: 'Discover also links to conversation management, token usage and diagnostics. ' +
            'Pin frequent destinations to desktop navigation.',
          points: ['Select a card to open the tool.', 'Use the pin on a card to add or remove its shortcut.'],
        },
      ],
      steps: ['Open Discover on desktop.', 'Open notes, spreadsheets or boards.', 'Go back and pin a favorite.'],
      note: 'Available tools vary by client and version. The screenshot uses the desktop sidebar. ' +
        'Shortcuts appear in different places with top navigation.',
      faqs: [
        {
          question: 'How can I open notes or boards quickly?',
          answer: 'In Discover on desktop, select the pin on a tool card. Open it directly from navigation next time.',
        },
        {
          question: 'Where can I see usage?',
          answer: 'Open the token summary to see consumption trends based on locally recorded activity.',
        },
      ],
    },
  },
];
