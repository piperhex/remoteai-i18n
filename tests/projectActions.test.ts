import { expect, it } from 'vitest';
import { resources } from '../src/catalogs/client';
import { createI18n } from '../src/engine';

it('switches the project card and folder picker offline and uses the fallback language for plurals', () => {
  const app = createI18n({ locale: 'zh', resources, enabledLanguages: ['zh', 'en', 'ja', 'ru'] });
  expect(app.t('client.projectActions.chatCount', { count: 1 })).toBe('1 次聊天');
  expect(app.t('client.projectActions.replaceFolder')).toBe('替换文件夹');
  app.setLocale('en');
  expect(app.t('client.projectActions.chatCount', { count: 1 })).toBe('1 chat');
  expect(app.t('client.projectActions.chatCount', { count: 0 })).toBe('0 chats');
  app.setLocale('ja');
  expect(app.t('client.projectActions.edit')).toBe('プロジェクトを編集');
  app.setLocale('ru');
  expect(app.t('client.projectActions.chatCount', { count: 2 })).toBe('2 чата');
  expect(app.t('client.projectActions.chatCount', { count: 12 })).toBe('12 чатов');
  const fallback = createI18n({ locale: 'ja', resources: { en: resources.en } });
  expect(fallback.t('client.projectActions.chatCount', { count: 1 })).toBe('1 chat');
});
