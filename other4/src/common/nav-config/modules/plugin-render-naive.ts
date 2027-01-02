import { NavVO } from '@/common/nav'

export const pluginRenderNaiveNavConfig: NavVO = {
  // 第三方插件 - 渲染 naive-ui 组件
  i18nKey: 'app.otherNames.pluginRenderNaive',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderNaiveInstall', routerLink: { name: 'PluginRenderNaiveInstall' } }
      ]
    }
  ]
}
