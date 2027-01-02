import { NavVO } from '@/common/nav'

export const pluginRenderEchartsNavConfig: NavVO = {
  // 第三方插件 - echarts 图表
  i18nKey: 'app.otherNames.pluginRenderEcharts',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // NPM 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderEchartsStartNpmInstall', routerLink: { name: 'PluginRenderEchartsStartNpmInstall' } },
        // CDN 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderEchartsStartCdnInstall', routerLink: { name: 'PluginRenderEchartsStartCdnInstall' } }
      ]
    }
  ]
}
