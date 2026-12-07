export const en = {
  'nav.browserAgents': 'Browser UA profiles',
  'browserAgents.add': 'Add profile',
  'browserAgents.desktop': 'Desktop UA',
  'browserAgents.mobile': 'Mobile UA',
  'browserAgents.help': 'Each profile pairs a desktop and a mobile User-Agent. The browser uses the mobile UA in device mode. Chrome is included by default.',
  'browserAgents.invalid': 'Enter a name and both User-Agent values. Each UA must fit on one line.',
  'browserAgents.read': 'View browser UA profiles',
  'browserAgents.manage': 'Manage browser UA profiles',
  'browserAgents.failed': 'Could not load or save the profiles. Try again.',
};

export const zh: Record<keyof typeof en, string> = {
  'nav.browserAgents': '浏览器 UA 配置',
  'browserAgents.add': '添加配置',
  'browserAgents.desktop': '桌面 UA',
  'browserAgents.mobile': '手机 UA',
  'browserAgents.help': '每组包含桌面和手机两条 User-Agent。浏览器进入设备模拟时会使用手机 UA，默认内置 Chrome。',
  'browserAgents.invalid': '请填写名称、桌面 UA 和手机 UA，每条 UA 只能占一行。',
  'browserAgents.read': '查看浏览器 UA 配置',
  'browserAgents.manage': '管理浏览器 UA 配置',
  'browserAgents.failed': '无法读取或保存配置，请重试。',
};

export const ru: Record<keyof typeof en, string> = {
  'nav.browserAgents': 'Профили User-Agent',
  'browserAgents.add': 'Добавить профиль',
  'browserAgents.desktop': 'UA компьютера',
  'browserAgents.mobile': 'UA телефона',
  'browserAgents.help': 'Каждый профиль содержит User-Agent компьютера и телефона. В режиме эмуляции используется мобильный UA. Chrome доступен по умолчанию.',
  'browserAgents.invalid': 'Введите название и оба значения User-Agent. Каждое значение должно занимать одну строку.',
  'browserAgents.read': 'Просмотр профилей User-Agent',
  'browserAgents.manage': 'Управление профилями User-Agent',
  'browserAgents.failed': 'Не удалось загрузить или сохранить профили. Попробуйте ещё раз.',
};
