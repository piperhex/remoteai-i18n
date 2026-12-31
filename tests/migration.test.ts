import loungeAttachments from '../src/catalogs/client/zh/loungeAttachments.json';
import lanWeb from '../src/catalogs/client/zh/lanWeb.json';
import officialAccounts from '../src/catalogs/client/zh/officialAccounts.json';
import modelFingerprint from '../src/catalogs/client/zh/modelFingerprint.json';
import composerModes from '../src/catalogs/client/zh/composerModes.json';
import antigravity from '../src/catalogs/client/zh/antigravity.json';
import imageEditor from '../src/catalogs/client/zh/imageEditor.json';
import cliGui from '../src/catalogs/client/zh/cliGui.json';
import cliVersions from '../src/catalogs/client/zh/cliVersions.json';
import remoteCommand from '../src/catalogs/client/zh/remoteCommand.json';
import localAgent from '../src/catalogs/client/zh/localAgent.json';
import proxyWebSocket from '../src/catalogs/client/zh/proxyWebSocket.json';
import computerUseAdmin from '../src/catalogs/client/zh/computerUseAdmin.json';
import toolResults from '../src/catalogs/client/zh/toolResults.json';
import { createHash } from 'node:crypto';
import taskRecovery from '../src/catalogs/client/zh/taskRecovery.json';
import { expect, it } from 'vitest';
import { resources as client } from '../src/catalogs/client';
import { createI18n } from '../src/engine';
import type { Messages } from '../src/messages';
import { createErrorFormatter } from '../src/errors';
import gitConflicts from '../src/catalogs/client/zh/git-conflicts.json';
import gitActivity from '../src/catalogs/client/zh/gitActivity.json';
import changeReview from '../src/catalogs/client/zh/changeReview.json';
import discovery from '../src/catalogs/client/zh/discovery.json';
import mindMap from '../src/catalogs/client/zh/mindMap.json';
import library from '../src/catalogs/client/zh/library.json';
import boards from '../src/catalogs/client/zh/boards.json';
import notes from '../src/catalogs/client/zh/notes.json';
import workbooks from '../src/catalogs/client/zh/workbooks.json';
import presentations from '../src/catalogs/client/zh/presentations.json';
import totpBinding from '../src/catalogs/client/zh/totpBinding.json';
import deviceScreen from '../src/catalogs/client/zh/deviceScreen.json';
import webhooks from '../src/catalogs/client/zh/webhooks.json';
import messageQueue from '../src/catalogs/client/zh/messageQueue.json';
import ssh from '../src/catalogs/client/zh/ssh.json';
import downloadSelection from '../src/catalogs/client/zh/downloadSelection.json';
import downloadTiming from '../src/catalogs/client/zh/downloadTiming.json';
import downloadWorkspace from '../src/catalogs/client/zh/downloadWorkspace.json';
import browserDownloads from '../src/catalogs/client/zh/browserDownloads.json';
import commandMetrics from '../src/catalogs/client/zh/commandMetrics.json';
import runningAgents from '../src/catalogs/client/zh/runningAgents.json';
import requestErrors from '../src/catalogs/client/zh/requestErrors.json';
import chatQuota from '../src/catalogs/client/zh/chatQuota.json';
import chatCredits from '../src/catalogs/client/zh/chatCredits.json';
import chatSettings from '../src/catalogs/client/zh/chatSettings.json';
import connectionAttempts from '../src/catalogs/client/zh/connectionAttempts.json';
import p2p from '../src/catalogs/client/zh/p2p.json';
import codexStatus from '../src/catalogs/client/zh/codexStatus.json';
import sheet from '../src/catalogs/client/zh/sheet.json';
import projectBrowserFiles from '../src/catalogs/client/zh/projectBrowserFiles.json';
import projectEditorWindow from '../src/catalogs/client/zh/projectEditorWindow.json';
import conversationWorkspace from '../src/catalogs/client/zh/conversationWorkspace.json';
import accountAlias from '../src/catalogs/client/zh/accountAlias.json';
import accountOverview from '../src/catalogs/client/zh/accountOverview.json';
import filePreview from '../src/catalogs/client/zh/filePreview.json';
import pdfReader from '../src/catalogs/client/zh/pdfReader.json';
import projectActions from '../src/catalogs/client/zh/projectActions.json';
import groups from '../src/catalogs/client/zh/groups.json';
import projectExplorer from '../src/catalogs/client/zh/projectExplorer.json';
import projectPicker from '../src/catalogs/client/zh/projectPicker.json';
import mappingHub from '../src/catalogs/client/zh/mappingHub.json';
import portManager from '../src/catalogs/client/zh/portManager.json';
import androidDisplay from '../src/catalogs/client/zh/androidDisplay.json';
import tabletDisplay from '../src/catalogs/client/zh/tabletDisplay.json';
import mappingEditor from '../src/catalogs/client/zh/mappingEditor.json';
import mappingCertificate from '../src/catalogs/client/zh/mappingCertificate.json';
import jsonPreview from '../src/catalogs/client/zh/jsonPreview.json';
import modelSelection from '../src/catalogs/client/zh/modelSelection.json';
import npmScripts from '../src/catalogs/client/zh/npmScripts.json';
import gitBlame from '../src/catalogs/client/zh/gitBlame.json';
import gitUpdate from '../src/catalogs/client/zh/gitUpdate.json';
import gitSync from '../src/catalogs/client/zh/gitSync.json';
import gitProject from '../src/catalogs/client/zh/gitProject.json';
import gitTimeline from '../src/catalogs/client/zh/gitTimeline.json';
import gitStaging from '../src/catalogs/client/zh/gitStaging.json';
import gitExtras from '../src/catalogs/client/zh/gitExtras.json';
import remoteDesktopAccess from '../src/catalogs/client/zh/remoteDesktopAccess.json';
import lounge from '../src/catalogs/client/zh/lounge.json';
import loungeModeration from '../src/catalogs/client/zh/loungeModeration.json';
import loungeMobile from '../src/catalogs/client/zh/loungeMobile.json';
import loungeNewChat from '../src/catalogs/client/zh/loungeNewChat.json';
import loungeOrdering from '../src/catalogs/client/zh/loungeOrdering.json';
import loungeNames from '../src/catalogs/client/zh/loungeNames.json';
import loungeMenus from '../src/catalogs/client/zh/loungeMenus.json';
import loungeAssistance from '../src/catalogs/client/zh/loungeAssistance.json';
import loungeNotifications from '../src/catalogs/client/zh/loungeNotifications.json';
import loungeTray from '../src/catalogs/client/zh/loungeTray.json';
import loungeHistoryActions from '../src/catalogs/client/zh/loungeHistoryActions.json';
import conversationSync from '../src/catalogs/client/zh/conversation-sync.json';
import questions from '../src/catalogs/client/zh/questions.json';
import cleanup from '../src/catalogs/client/zh/cleanup.json';
import mail from '../src/catalogs/client/zh/mail.json';

const baselines = {
  "client": "acc3096e3fa4fcfae9017bbcc4d56aeedec12fc972e186b1db16c140ed1f28aa",
};

// New complete templates added after migration are covered by the catalog completeness checks.
const additions = new Set(['client.chat.usePlugin',
  ...Object.keys(imageEditor),
  ...Object.keys(cleanup),
  ...Object.keys(mail),
  ...Object.keys(lanWeb),
  'client.terminal.openInSidebarBrowser', 'client.terminal.openInStandaloneBrowser',
  'client.terminal.openInExternalBrowser',
  ...Object.keys(officialAccounts),
  ...Object.keys(modelFingerprint),
  ...Object.keys(composerModes),
  ...Object.keys(antigravity),
  ...Object.keys(taskRecovery),
  ...Object.keys(cliGui),
  ...Object.keys(cliVersions),
  ...Object.keys(conversationSync),
  ...Object.keys(questions),
  ...Object.keys(remoteCommand),
  ...Object.keys(computerUseAdmin),
  ...Object.keys(toolResults),
  ...Object.keys(gitConflicts),
  ...Object.keys(gitActivity),
  ...Object.keys(changeReview),
  ...Object.keys(discovery),
  ...Object.keys(mindMap),
  ...Object.keys(library),
  ...Object.keys(boards),
  ...Object.keys(notes),
  ...Object.keys(workbooks),
  ...Object.keys(presentations),
  ...Object.keys(totpBinding),
  ...Object.keys(deviceScreen),
  ...Object.keys(webhooks),
  ...Object.keys(messageQueue),
  ...Object.keys(localAgent),
  ...Object.keys(proxyWebSocket),
  ...Object.keys(ssh),
  ...Object.keys(downloadSelection),
  ...Object.keys(downloadTiming),
  ...Object.keys(downloadWorkspace),
  ...Object.keys(browserDownloads),
  ...Object.keys(commandMetrics),
  ...Object.keys(runningAgents),
  ...Object.keys(requestErrors),
  ...Object.keys(chatQuota),
  ...Object.keys(chatCredits),
  ...Object.keys(chatSettings),
  ...Object.keys(connectionAttempts),
  ...Object.keys(p2p),
  ...Object.keys(codexStatus),
  ...Object.keys(sheet),
  ...Object.keys(projectBrowserFiles),
  ...Object.keys(projectEditorWindow),
  ...Object.keys(conversationWorkspace),
  ...Object.keys(accountAlias),
  ...Object.keys(accountOverview),
  ...Object.keys(filePreview),
  ...Object.keys(pdfReader),
  ...Object.keys(projectActions),
  ...Object.keys(groups),
  ...Object.keys(projectExplorer),
  ...Object.keys(projectPicker),
  ...Object.keys(mappingHub),
  ...Object.keys(portManager),
  ...Object.keys(androidDisplay),
  ...Object.keys(tabletDisplay),
  ...Object.keys(mappingEditor),
  ...Object.keys(mappingCertificate),
  ...Object.keys(jsonPreview),
  ...Object.keys(modelSelection),
  ...Object.keys(npmScripts),
  ...Object.keys(gitBlame),
  ...Object.keys(gitUpdate),
  ...Object.keys(gitSync),
  ...Object.keys(gitProject),
  ...Object.keys(gitTimeline),
  ...Object.keys(gitStaging),
  ...Object.keys(gitExtras),
  ...Object.keys(remoteDesktopAccess),
  ...Object.keys(lounge),
  ...Object.keys(loungeModeration),
  ...Object.keys(loungeMobile),
  ...Object.keys(loungeNewChat),
  ...Object.keys(loungeOrdering),
  ...Object.keys(loungeNames),
  ...Object.keys(loungeMenus),
  ...Object.keys(loungeAttachments),
  ...Object.keys(loungeAssistance),
  ...Object.keys(loungeNotifications),
  ...Object.keys(loungeTray),
  ...Object.keys(loungeHistoryActions),
  'client.remoteDesktop.takeoverTitle', 'client.remoteDesktop.takeoverMessage',
  'client.remoteDesktop.takeoverConfirm', 'client.remoteDesktop.takeoverCancel',
  'client.remoteDesktop.connectionInUse', 'client.remoteDesktop.connectionCancelled',
  'client.appearance.globalFontSize', 'client.appearance.globalFontDescription',
  'client.appearance.followGlobalFont', 'client.appearance.followGlobalFontDescription',
  'client.appearance.guiFontSettings',
  'client.workspaceSettings.themeScope', 'client.workspaceSettings.skinTab', 'client.workspaceSettings.skinScope',
  'client.settings.followSystem',
  'client.settings.twoFactorKeyCloudSync',
  'client.chat.attachments.count', 'client.chat.attachments.view', 'client.chat.attachments.details',
  'client.chat.attachments.viewFile', 'client.chat.attachments.name', 'client.chat.attachments.path',
  'client.chat.attachments.size', 'client.chat.attachments.modified', 'client.chat.attachments.bytes',
  'client.chat.attachments.loading', 'client.chat.attachments.unavailable', 'client.chat.attachments.pathPending',
  'client.chat.attachments.folderSize',
]);

it('explains offline that Agent Hub appearance stays on the viewing computer in both modes', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  const localOnly = {
    zh: '只保存在本机', en: 'only on this computer', ja: 'この PC にのみ', ru: 'только на этом компьютере',
  };
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.workspaceSettings.skinTab')).not.toBe(app.t('client.configLabels.theme'));
    for (const key of ['client.workspaceSettings.themeScope', 'client.workspaceSettings.skinScope'] as const) {
      expect(app.t(key)).toContain(localOnly[locale]);
      expect(app.t(key)).toMatch(/远程|remote|リモート|удалённом/);
    }
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.workspaceSettings.skinScope')).toBe(client.en['client.workspaceSettings.skinScope']);
});

it('distinguishes the PC tablet controls from Android app displays across offline languages', () => {
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages: ['zh', 'en', 'ja', 'ru'] });
  for (const locale of ['zh', 'en', 'ja', 'ru'] as const) {
    app.setLocale(locale);
    expect(app.t('client.tabletDisplay.title')).not.toBe(app.t('client.androidDisplay.title'));
    for (const platform of ['Windows', 'Mac', 'Android']) {
      expect(app.t('client.tabletDisplay.hostReady')).toContain(platform);
    }
    expect(app.t('client.tabletDisplay.macPermissions')).toContain('Mac');
    expect(app.t('client.tabletDisplay.macVersion')).toContain('macOS 13');
    expect(app.t('client.tabletDisplay.service')).toContain('Windows');
    expect(app.t('client.tabletDisplay.adbMissing')).toContain(app.t('client.discovery.connectPhone'));
    expect(app.t('client.tabletDisplay.sent', { fps: 144 })).toContain('144');
    expect(app.t('client.tabletDisplay.refresh', { hz: 144 })).toContain('144');
    expect(app.t('client.tabletDisplay.refreshHint')).toContain('USB');
    expect(app.t('client.tabletDisplay.refreshFailed')).toContain('USB');
    expect(app.t('client.tabletDisplay.bitrate', { mbps: 64 })).toContain('64');
    expect(app.t('client.tabletDisplay.mode', { width: 3200, height: 2136, fps: 144 }))
      .toContain('3200 × 2136 · 144');
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.tabletDisplay.title')).toBe(client.en['client.tabletDisplay.title']);
  expect(fallback.t('client.tabletDisplay.macPermissions')).toBe(client.en['client.tabletDisplay.macPermissions']);
});

it('preserves the complete pre-migration Chinese, English and Russian copy', () => {
  for (const [module, resources] of Object.entries({ client })) {
    const dictionaries: Record<string, Messages> = resources;
    const legacyText = (language: string, key: string) => {
      const value = dictionaries[language][key];
      if (typeof value !== 'string') throw new Error(`Expected legacy text for ${language}/${key}`);
      return value;
    };
    const entries = Object.keys(dictionaries.zh)
      .filter(key => key !== 'client.app.webPageTitle' && !key.startsWith('client.skills.') && !additions.has(key))
      .map(key => ['zh', 'en', 'ru'].map(language => legacyText(language, key)))
      .sort((a, b) => a[0].localeCompare(b[0], 'en'));
    expect(createHash('sha256').update(JSON.stringify(entries)).digest('hex'))
      .toBe(baselines[module as keyof typeof baselines]);
  }
});

it('localizes compact account totals and update times offline', () => {
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages: ['zh', 'en', 'ja', 'ru'] });
  expect(app.t('client.accounts.summaryCount', { count: 3 })).toBe('3 个账号');
  expect(app.t('client.accounts.summaryOnline', { count: 6 })).toBe('6 台在线设备');
  expect(app.t('client.accounts.summaryUpdated', { time: '14:54' })).toBe('14:54 更新');
  app.setLocale('en');
  expect(app.t('client.accounts.summaryCount', { count: 1 })).toBe('1 account');
  app.setLocale('ja');
  expect(app.t('client.accounts.summaryOnline', { count: 2 })).toBe('オンライン 2 台');
  app.setLocale('ru');
  expect(app.t('client.accounts.summaryCount', { count: 2 })).toBe('2 аккаунта');
  expect(app.t('client.accounts.summaryOnline', { count: 0 })).toBe('0 устройств в сети');
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.accounts.summaryOnline', { count: 2 })).toBe('2 devices online');
});

it('switches composer modes offline and falls back when the selected catalog is missing', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.composer.plan')).toBe(client[locale]['client.composer.plan']);
    expect(app.t('client.composer.exitPlan')).not.toBe(app.t('client.composer.exitGoal'));
    expect(app.t('client.composer.planPlaceholder')).not.toBe(app.t('client.chat.describeYourGoal'));
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.composer.planHint')).toBe(client.en['client.composer.planHint']);
});

it('localizes offline model comparisons and their request limits', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  for (const language of enabledLanguages) {
    app.setLocale(language);
    expect(app.t('client.modelFingerprint.title')).toBe(client[language]['client.modelFingerprint.title']);
    expect(app.t('client.modelFingerprint.confirm', { count: 12 })).toContain('12');
    expect(app.t('client.modelFingerprint.confidence', { value: '89%' })).toContain('89%');
    expect(app.t('client.modelFingerprint.model', { name: 'Sample' })).toContain('Sample');
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.modelFingerprint.caution')).toBe(client.en['client.modelFingerprint.caution']);
});

it('switches the offline Git panel labels and pluralizes directory counts', () => {
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages: ['zh', 'en', 'ja', 'ru'] });
  const currentVersion = { zh: '当前版本', en: 'Current Version', ja: '現在のバージョン', ru: 'Текущая версия' };
  for (const language of ['zh', 'en', 'ja', 'ru'] as const) {
    app.setLocale(language);
    expect(app.t('client.gitTimeline.workspace')).toBe(currentVersion[language]);
    expect(app.t('client.gitSync.workingTree')).toContain(currentVersion[language]);
    expect(app.t('client.gitProject.new')).toBe(client[language]['client.gitProject.new']);
    expect(app.t('client.gitProject.trustHint', { host: 'source.example' })).toContain('source.example');
    expect(app.t('client.gitProject.receiving', { percent: 42 })).toContain('42');
    expect(app.t('client.gitStaging.logTab')).toBe(client[language]['client.gitStaging.logTab']);
    expect(app.t('client.gitStaging.fileCount', { count: 2 })).toContain('2');
    expect(app.t('client.gitStaging.differenceCount', { count: 2 })).toContain('2');
    expect(app.t('client.gitStaging.syncScroll')).toBe(client[language]['client.gitStaging.syncScroll']);
  }
  app.setLocale('en');
  expect(app.t('client.gitStaging.fileCount', { count: 1 })).toBe('1 file');
  expect(app.t('client.gitStaging.fileCount', { count: 3 })).toBe('3 files');
  expect(app.t('client.gitStaging.differenceCount', { count: 1 })).toBe('1 difference');
  expect(app.t('client.gitStaging.differenceCount', { count: 4 })).toBe('4 differences');
  app.setLocale('ru');
  expect(app.t('client.gitStaging.fileCount', { count: 5 })).toBe('5 файлов');
  expect(app.t('client.gitStaging.differenceCount', { count: 2 })).toBe('2 отличия');
  expect(app.t('client.gitStaging.differenceCount', { count: 5 })).toBe('5 отличий');
});

it('explains webhook permissions and delivery in each offline language and falls back to English', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  for (const language of enabledLanguages) {
    app.setLocale(language);
    expect(app.t('client.webhooks.permission')).toBe(client[language]['client.webhooks.permission']);
    expect(app.t('client.webhooks.selectPending')).toBe(client[language]['client.webhooks.selectPending']);
    expect(app.t('client.webhooks.selectedCount', { count: 18 })).toContain('18');
    expect(app.t('client.webhooks.referenceName', { count: 18 })).toContain('18');
    expect(app.t('client.webhooks.addToDraft')).not.toBe(app.t('client.webhooks.send'));
    expect(app.t('client.webhooks.lastUsed', { time: '12:34' })).toContain('12:34');
    expect(app.t('client.webhooks.deliverHint')).not.toBe(app.t('client.webhooks.createHint'));
    expect(app.t('client.webhooks.copyAll')).toBe(client[language]['client.webhooks.copyAll']);
    expect(app.t('client.webhooks.devicesHint')).toContain('deviceId');
    expect(app.t('client.webhooks.deviceHint')).toContain('device.list');
    expect(app.t('client.webhooks.guideTitle')).toContain('title');
    expect(app.t('client.webhooks.guideRetry')).toContain('requestId');
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.webhooks.saveKey')).toBe(client.en['client.webhooks.saveKey']);
  expect(fallback.t('client.webhooks.draftHint')).toBe(client.en['client.webhooks.draftHint']);
  expect(fallback.t('client.webhooks.guideIntro')).toBe(client.en['client.webhooks.guideIntro']);
});

it('has Android display copy and app-specific labels offline in every client language', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  for (const language of enabledLanguages) {
    app.setLocale(language);
    expect(app.t('client.androidDisplay.title')).toBe(client[language]['client.androidDisplay.title']);
    expect(app.t('client.discovery.connectPhone')).toBe(client[language]['client.discovery.connectPhone']);
    expect(app.t('client.discovery.connectPhone')).not.toBe(app.t('client.androidDisplay.title'));
    expect(app.t('client.androidDisplay.closeApp', { app: 'Example' })).toContain('Example');
    expect(app.t('client.androidDisplay.uninstalled', { app: 'Example' })).toContain('Example');
    expect(app.t('client.androidDisplay.importApk')).toContain('APK');
    expect(app.t('client.androidDisplay.mute')).not.toBe(app.t('client.androidDisplay.unmute'));
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.androidDisplay.title')).toBe(client.en['client.androidDisplay.title']);
  expect(fallback.t('client.discovery.connectPhone')).toBe(client.en['client.discovery.connectPhone']);
  expect(fallback.t('client.androidDisplay.uninstallHint')).toBe(client.en['client.androidDisplay.uninstallHint']);
});

it('keeps the two WebSocket switches distinct and available offline after language changes', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  const format = createErrorFormatter(client);
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.proxyWebSocket.agentHub')).toContain('Agent Hub');
    expect(app.t('client.proxyWebSocket.local')).toContain('WebSocket');
    expect(app.t('client.proxyWebSocket.idleDisconnect')).toBe(client[locale]['client.proxyWebSocket.idleDisconnect']);
    expect(app.t('client.proxyWebSocket.idleHint')).toContain('60');
    expect(app.t('client.proxyWebSocket.idleInvalid')).toContain('60');
    expect(app.t('client.proxyImageReuse.agentHub')).toContain('Agent Hub');
    expect(app.t('client.proxyImageReuse.local')).not.toBe(app.t('client.proxyImageReuse.agentHub'));
    expect(app.t('client.proxyImageReuse.description')).toContain('OpenAI');
    expect(app.t('client.proxyWebSocket.agentHub')).not.toBe(app.t('client.proxyWebSocket.local'));
    expect(app.t('client.proxyWebSocket.description')).toContain('HTTP');
    expect(app.t('client.proxyWebSocket.restart')).toContain('Codex CLI');
    expect(format(locale, 'client.proxyWebSocket.interrupted')).toBe(client[locale]['client.proxyWebSocket.interrupted']);
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.proxyWebSocket.tab')).toBe(client.en['client.proxyWebSocket.tab']);
  expect(fallback.t('client.proxyWebSocket.idleDisconnect')).toBe(client.en['client.proxyWebSocket.idleDisconnect']);
});

it('keeps CLI version controls offline and preserves exact versions across language changes', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  const format = createErrorFormatter(client);
  const version = '0.161.0';
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.cliVersions.pause')).toBe(client[locale]['client.cliVersions.pause']);
    expect(app.t('client.cliVersions.pause')).not.toBe(app.t('client.cliVersions.resume'));
    expect(app.t('client.cliVersions.pinTo', { version })).toContain(version);
    expect(app.t('client.cliVersions.pinned', { version })).toContain(version);
    expect(format(locale, 'client.cliVersions.locked')).toBe(client[locale]['client.cliVersions.locked']);
  }
});

it('keeps the selected agent computer and the command status readable offline in every client language', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  const format = createErrorFormatter(client);
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.localAgent.via', { computer: 'Office PC' })).toContain('Office PC');
    expect(app.t('client.localAgent.description')).toContain(app.t('client.git.local'));
    expect(app.t('client.localAgent.description')).toContain(app.t('client.git.remote'));
    expect(format(locale, 'client.localAgent.unconfirmed')).toBe(client[locale]['client.localAgent.unconfirmed']);
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.localAgent.enabled')).toBe(client.en['client.localAgent.enabled']);
});

it('keeps Android device access prompts available offline after a language switch', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.wifiDebug.connected', { port: 37123 })).toContain('37123');
    expect(app.t('client.wifiDebug.rootHint')).toMatch(/root/i);
    for (const key of ['client.wifiDebug.askEach', 'client.wifiDebug.allowAll', 'client.wifiDebug.allowAllActive',
      'client.wifiDebug.approvalMode', 'client.wifiDebug.allowAllTitle', 'client.wifiDebug.allowAllDetails',
      'client.wifiDebug.allowAllReset'] as const) {
      expect(app.t(key)).toBe(client[locale][key]);
    }
    expect(app.t('client.wifiDebug.askEach')).not.toBe(app.t('client.wifiDebug.allowAll'));
    expect(app.t('client.wifiDebug.adbRoot')).toMatch(/ADB.*Root/i);
    expect(app.t('client.phoneChat.hint', { phone: 'Pixel 9' })).toContain('Pixel 9');
    expect(app.t('client.phoneChat.via', { phone: 'Pixel 9', computer: 'Workstation' }))
      .toBe('Pixel 9 · Workstation');
    expect(app.t('client.wifiDebug.basicHint')).toBe(client[locale]['client.wifiDebug.basicHint']);
    expect(app.t('client.fileReferences.describeATaskFilesConversationsSkillsCoze')).toContain('#@');
  }
});

it('keeps connection attempts available offline and formats their measurements after a language switch', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.connectionAttempts.entry')).toMatch(/Relay.*P2P/);
    expect(app.t('client.connectionAttempts.available', { ms: 26 })).toContain('26');
    expect(app.t('client.connectionAttempts.checking')).toBe(client[locale]['client.connectionAttempts.checking']);
    expect(app.t('client.connectionAttempts.unreachable')).toBe(client[locale]['client.connectionAttempts.unreachable']);
    expect(app.t('client.connectionAttempts.retention', { limit: 50 })).toContain('50');
  }
});

it('keeps P2P settings available offline without translating candidate addresses', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  const ip = '2001:db8::a';
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.p2p.tab')).toBe(client[locale]['client.p2p.tab']);
    expect(app.t('client.p2p.addressProtocol', { ip })).toContain(ip);
    expect(app.t('client.p2p.tcpOnly')).toMatch(/TCP/);
    expect(app.t('client.p2p.udpOnly')).toMatch(/UDP/);
    expect(app.t('client.p2p.ipv4Only')).toContain('IPv4');
    expect(app.t('client.p2p.ipv6Only')).toContain('IPv6');
    expect(app.t('client.p2p.exit')).toContain('IP');
    expect(app.t('client.p2p.adapter')).not.toBe(app.t('client.p2p.exit'));
    const route = app.t('client.p2p.route', { source: ip, protocol: 'UDP' });
    expect(route).toContain(ip);
    expect(route).toContain('UDP');
    expect(app.t('client.p2p.probeFailed')).toBe(client[locale]['client.p2p.probeFailed']);
    expect(app.t('client.p2p.exclude')).not.toBe(app.t('client.p2p.restore'));
  }
});

it('switches the offline subagent panel without translating agent names or losing quantities', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.runningAgents.title')).toBe('SubAgents');
    expect(app.t('client.runningAgents.details', { name: 'frontend_{name}' })).toContain('frontend_{name}');
    expect(app.t('client.runningAgents.tools', { count: 12 })).toContain('12');
    expect(app.t('client.runningAgents.files', { count: 3 })).toContain('3');
    expect(app.t('client.runningAgents.tokens', { value: '18.2k' })).toContain('18.2k');
  }
});

it('switches the offline authenticator prompt without changing the account email', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  const email = 'user+test@example.test';
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.totpBinding.official')).toContain('ChatGPT');
    expect(app.t('client.totpBinding.message', { email })).toContain(email);
  }
});

it('keeps context separate and accepts code + params without interpreting parameter values', () => {
  const app = createI18n({ locale: 'en', resources: client });
  expect(app.t('client.chat.apply')).toBe('Apply');
  const format = createErrorFormatter(client);
  expect(format('en', { code: 'client.conversation.manageProject', params: { value1: '取消 {value1}' } }))
    .toBe('Manage project: 取消 {value1}');
  expect(format('ru', 'account_id=42 /home/project/source.ts {name}'))
    .toBe('account_id=42 /home/project/source.ts {name}');
  expect(app.text('取消')).toBe('取消');
});

it('keeps the Wi-Fi root warning and connection details available offline', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    expect(app.t('client.wifiDebug.adbRootTitle')).toMatch(/root/i);
    expect(app.t('client.wifiDebug.adbRootDetails')).toMatch(/root/i);
    expect(app.t('client.wifiDebug.adbRootNotice')).toMatch(/root/i);
    expect(app.t('client.wifiDebug.adbRootConnected', { port: 41235 })).toMatch(/root.*41235/i);
    expect(app.t('client.wifiDebug.adbRootConfirm')).toBe(client[locale]['client.wifiDebug.adbRootConfirm']);
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  expect(fallback.t('client.wifiDebug.adbRootScope')).toBe(client.en['client.wifiDebug.adbRootScope']);
});

it('ships Git review, sync, history and workspace actions offline in every client locale', () => {
  const enabledLanguages = ['zh', 'en', 'ja', 'ru'] as const;
  const app = createI18n({ locale: 'zh', resources: client, enabledLanguages });
  const keys = ['client.gitStaging.preview', 'client.gitSync.pushTitle',
    'client.gitTimeline.search', 'client.gitTimeline.viewOptions', 'client.gitTimeline.notPicked',
    'client.gitTimeline.tagNames', 'client.gitExtras.saves'] as const;
  for (const locale of enabledLanguages) {
    app.setLocale(locale);
    for (const key of keys) expect(app.t(key)).toBe(client[locale][key]);
    expect(app.t('client.gitExtras.mergeConfirm', { branch: 'feature/a-1' })).toContain('feature/a-1');
  }
  const fallback = createI18n({ locale: 'ja', resources: { en: client.en } });
  for (const key of keys) expect(fallback.t(key)).toBe(client.en[key]);
});
