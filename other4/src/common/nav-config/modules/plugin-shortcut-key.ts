import { NavVO } from '@/common/nav'

export const pluginShortcutKeyNavConfig: NavVO = {
  // 官方插件 - 快捷键
  i18nKey: 'app.otherNames.pluginShortcutKey',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // NPM 安装插件
        { i18nKey: 'app.otherMenu.pluginShortcutKeyStartNpmInstall', routerLink: { name: 'PluginShortcutKeyStartNpmInstall' } },
        // CDN 安装插件
        { i18nKey: 'app.otherMenu.pluginShortcutKeyStartCdnInstall', routerLink: { name: 'PluginShortcutKeyStartCdnInstall' } }
      ]
    }
  ]
}
