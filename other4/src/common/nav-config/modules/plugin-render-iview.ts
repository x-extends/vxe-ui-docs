import { NavVO } from '@/common/nav'

export const pluginRenderIViewNavConfig: NavVO = {
  // 第三方插件 - 渲染 view-design,iview 组件
  i18nKey: 'app.otherNames.pluginRenderIview',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderIViewInstall', routerLink: { name: 'PluginRenderIViewInstall' } }
      ]
    }
  ]
}
