import { NavVO } from '@/common/nav'

export const pluginValidatorNavConfig: NavVO = {
  // 官方插件 - 数据校验
  i18nKey: 'app.otherNames.pluginValidator',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // NPM 安装插件
        { i18nKey: 'app.otherMenu.pluginValidatorStartNpmInstall', routerLink: { name: 'PluginValidatorStartNpmInstall' } },
        // CDN 安装插件
        { i18nKey: 'app.otherMenu.pluginValidatorStartCdnInstall', routerLink: { name: 'PluginValidatorStartCdnInstall' } }
      ]
    },
    {
      // Form 表单
      i18nKey: 'app.otherMenu.pluginForm',
      children: [
        // 常用校验
        { i18nKey: 'app.otherMenu.pluginValidatorFormBase', routerLink: { name: 'PluginValidatorFormBase' } }
      ]
    },
    {
      // Table 基础表格
      i18nKey: 'app.otherMenu.pluginTableBase',
      children: [
        // 常用校验
        { i18nKey: 'app.otherMenu.pluginValidatorTableBase', routerLink: { name: 'PluginValidatorTableBase' } }
      ]
    },
    {
      // Grid 配置式表格
      i18nKey: 'app.otherMenu.pluginGrid',
      children: [
        // 常用校验
        { i18nKey: 'app.otherMenu.pluginValidatorGridBase', routerLink: { name: 'PluginValidatorGridBase' } }
      ]
    }
  ]
}
