import { NavVO } from '@/common/nav'

export const pluginRenderTDesignNavConfig: NavVO = {
  // 第三方插件 - 渲染 tdesign 组件
  i18nKey: 'app.otherNames.pluginRenderTdesign',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderTDesignInstall', routerLink: { name: 'PluginRenderTDesignInstall' } }
      ]
    }
  ]
}
