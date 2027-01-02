import { NavVO } from '@/common/nav'

export const pluginRenderArcoNavConfig: NavVO = {
  // 第三方插件 - 渲染 arco-design 组件
  i18nKey: 'app.otherNames.pluginRenderArco',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderArcoInstall', routerLink: { name: 'PluginRenderArcoInstall' } }
      ]
    }
  ]
}
