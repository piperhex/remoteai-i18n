import type { Language } from './types';

interface Chapter {
  title: string;
  first: string;
  second: string;
}

interface Tour {
  nav: string;
  watch: string;
  title: string;
  description: string;
  recording: string;
  chaptersLabel: string;
  transcript: string;
  download: string;
  chapters: [Chapter, Chapter, Chapter, Chapter];
}

const tours: Record<Language, Tour> = {
  zh: {
    nav: '产品演示',
    watch: '观看演示',
    title: '从电脑到手机，审查代码改动',
    description: '用一次项目搜索优化，看看如何在 Agent Hub 里选择助手、核对测试结果和代码差异，再从手机继续对话。',
    recording: '桌面端与手机网页实录，使用示例项目和演示数据。',
    chaptersLabel: '视频章节',
    transcript: '查看分段文字稿',
    download: '下载视频',
    chapters: [
      {
        title: '选择编程助手',
        first: '在 Agent Hub 里选择 Codex、Claude 或 Gemini。',
        second: '打开项目对话，查看忽略大小写和首尾空格的搜索需求。',
      },
      {
        title: '检查执行过程',
        first: '展开处理过程，查看助手改了哪些文件、运行了哪些命令。',
        second: '点开测试命令，核对这次搜索测试的输出。',
      },
      {
        title: '逐行审查代码',
        first: '在已编辑文件里打开 search.ts，查看本轮修改。',
        second: '展开差异面板，切换到并排视图，对比修改前后的代码。',
      },
      {
        title: '用手机继续对话',
        first: '保持电脑在线，在手机网页端选择同一台电脑，打开原对话。',
        second: '对照测试结果，补充对中文项目名的搜索要求。',
      },
    ],
  },
  en: {
    nav: 'Product tour',
    watch: 'Watch demo',
    title: 'Review a code change from desktop to phone',
    description: 'Follow a search fix in Agent Hub. Choose an assistant, check test output and file changes, ' +
      'then continue the conversation on your phone.',
    recording: 'Recorded in the desktop and mobile web interfaces with a sample project and demo data.',
    chaptersLabel: 'Video chapters',
    transcript: 'Read the transcript',
    download: 'Download video',
    chapters: [
      {
        title: 'Choose an assistant',
        first: 'Choose Codex, Claude or Gemini in Agent Hub.',
        second: 'Open the chat about ignoring case and trimming spaces in search.',
      },
      {
        title: 'Check the test output',
        first: 'Expand the activity log to see file edits and commands.',
        second: 'Open the test command to check the search test results.',
      },
      {
        title: 'Compare the code',
        first: 'Open search.ts in the edited files to see what changed.',
        second: 'Expand the diff panel and compare both versions side by side.',
      },
      {
        title: 'Continue on your phone',
        first: 'Keep the host online. Select it in your mobile browser and open the same chat.',
        second: 'Review the results and ask about searches for Chinese project names.',
      },
    ],
  },
  ru: {
    nav: 'Демонстрация',
    watch: 'Смотреть видео',
    title: 'Проверка кода на компьютере и телефоне',
    description: 'На примере поиска в проекте узнайте, как в Agent Hub выбрать помощника, проверить тесты ' +
      'и изменения в файлах, а затем продолжить чат с телефона.',
    recording: 'Запись приложения для компьютера и мобильной веб-версии с учебным проектом и демоданными.',
    chaptersLabel: 'Главы видео',
    transcript: 'Читать текст видео',
    download: 'Скачать видео',
    chapters: [
      {
        title: 'Выбор помощника',
        first: 'Выберите Codex, Claude или Gemini в Agent Hub.',
        second: 'Откройте чат о поиске без учёта регистра и пробелов по краям.',
      },
      {
        title: 'Результаты тестов',
        first: 'Разверните ход работы, чтобы увидеть правки и команды.',
        second: 'Откройте команду запуска тестов и проверьте результаты.',
      },
      {
        title: 'Сравнение кода',
        first: 'Выберите search.ts в списке изменённых файлов.',
        second: 'Разверните панель и сравните две версии кода рядом.',
      },
      {
        title: 'Чат на телефоне',
        first: 'Оставьте компьютер в сети. Выберите его в браузере телефона и откройте тот же чат.',
        second: 'Сверьте результаты и попросите проверить поиск по китайским названиям проектов.',
      },
    ],
  },
  ja: {
    nav: '製品デモ',
    watch: 'デモを見る',
    title: 'パソコンとスマホでコードの変更を確認',
    description: 'プロジェクト検索の改善を例に、Agent Hub でアシスタントを選び、テスト結果と差分を確認して、スマホから会話を続ける手順を紹介します。',
    recording: 'サンプルプロジェクトとデモデータを使って、デスクトップ版とスマホの Web 版を収録しました。',
    chaptersLabel: 'チャプター',
    transcript: '動画のテキストを読む',
    download: '動画をダウンロード',
    chapters: [
      {
        title: 'アシスタントを選ぶ',
        first: 'Agent Hub で Codex、Claude、Gemini から選びます。',
        second: '大文字と小文字の違いや前後の空白を無視する検索機能について、プロジェクトの会話を開きます。',
      },
      {
        title: 'テスト結果を確認',
        first: '処理の詳細を開くと、編集したファイルと実行したコマンドを確認できます。',
        second: 'テストコマンドを開いて、検索機能のテスト結果を確認します。',
      },
      {
        title: 'コードの差分を比較',
        first: '編集済みのファイルから search.ts を開き、今回の変更を確認します。',
        second: '差分パネルを広げて、変更前後のコードを左右に並べて比較します。',
      },
      {
        title: 'スマホで会話を続ける',
        first: 'パソコンはオンラインのまま、スマホのブラウザーで同じパソコンを選び、会話を開きます。',
        second: '結果を確認し、中国語のプロジェクト名でも検索できるか追加で尋ねます。',
      },
    ],
  },
};

export function tour(language: Language) {
  return tours[language];
}
