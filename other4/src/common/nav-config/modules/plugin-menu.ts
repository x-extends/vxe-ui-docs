import { NavVO } from '@/common/nav'

export const pluginMenuNavConfig: NavVO = {
  // 官方插件 - 右键菜单
  i18nKey: 'app.otherNames.pluginMenu',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // NPM 安装插件
        { i18nKey: 'app.otherMenu.pluginMenuStartNpmInstall', routerLink: { name: 'PluginMenuStartNpmInstall' } },
        // CDN 安装插件
        { i18nKey: 'app.otherMenu.pluginMenuStartCdnInstall', routerLink: { name: 'PluginMenuStartCdnInstall' } }
      ]
    },
    {
      // Table 基础表格
      i18nKey: 'app.otherMenu.pluginTableBase',
      children: [
        // 表头菜单
        { i18nKey: 'app.otherMenu.pluginMenuTableHeader', routerLink: { name: 'PluginMenuTableHeader' } },
        // 单元格菜单
        { i18nKey: 'app.otherMenu.pluginMenuTableBody', routerLink: { name: 'PluginMenuTableBody' } },
        // 表尾菜单
        { i18nKey: 'app.otherMenu.pluginMenuTableFooter', routerLink: { name: 'PluginMenuTableFooter' } },
        // 完整右键菜单
        { i18nKey: 'app.otherMenu.pluginMenuTableFull', routerLink: { name: 'PluginMenuTableFull' } }
      ]
    },
    {
      // Grid 配置式表格
      i18nKey: 'app.otherMenu.pluginGrid',
      children: [
        // 表头菜单
        { i18nKey: 'app.otherMenu.pluginMenuGridHeader', routerLink: { name: 'PluginMenuGridHeader' } },
        // 单元格菜单
        { i18nKey: 'app.otherMenu.pluginMenuGridBody', routerLink: { name: 'PluginMenuGridBody' } },
        // 表尾菜单
        { i18nKey: 'app.otherMenu.pluginMenuGridFooter', routerLink: { name: 'PluginMenuGridFooter' } },
        // 完整右键菜单
        { i18nKey: 'app.otherMenu.pluginMenuGridFull', routerLink: { name: 'PluginMenuGridFull' } }
      ]
    }
  ]
}
