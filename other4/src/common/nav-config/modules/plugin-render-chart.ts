import { NavVO } from '@/common/nav'

export const pluginRenderChartNavConfig: NavVO = {
  // 官方插件 - 轻量级图表
  i18nKey: 'app.otherNames.pluginRenderChart',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // NPM 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderChartStartNpmInstall', routerLink: { name: 'PluginRenderChartStartNpmInstall' } },
        // CDN 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderChartStartCdnInstall', routerLink: { name: 'PluginRenderChartStartCdnInstall' } }
      ]
    },
    {
      // Table 基础表格
      i18nKey: 'app.otherMenu.pluginTableBase',
      children: [
        // 评分
        { i18nKey: 'app.otherMenu.pluginRenderChartTableRate', routerLink: { name: 'PluginRenderChartTableRate' } },
        // 进度条
        { i18nKey: 'app.otherMenu.pluginRenderChartTableProgress', routerLink: { name: 'PluginRenderChartTableProgress' } },
        // 柱状图
        { i18nKey: 'app.otherMenu.pluginRenderChartTableBar', routerLink: { name: 'PluginRenderChartTableBar' } },
        // 饼图
        { i18nKey: 'app.otherMenu.pluginRenderChartTablePie', routerLink: { name: 'PluginRenderChartTablePie' } },
        // 饼图组
        { i18nKey: 'app.otherMenu.pluginRenderChartTablePies', routerLink: { name: 'PluginRenderChartTablePies' } }
      ]
    },
    {
      // Grid 配置式表格
      i18nKey: 'app.otherMenu.pluginGrid',
      children: [
        // 评分
        { i18nKey: 'app.otherMenu.pluginRenderChartGridRate', routerLink: { name: 'PluginRenderChartGridRate' } },
        // 进度条
        { i18nKey: 'app.otherMenu.pluginRenderChartGridProgress', routerLink: { name: 'PluginRenderChartGridProgress' } },
        // 柱状图
        { i18nKey: 'app.otherMenu.pluginRenderChartGridBar', routerLink: { name: 'PluginRenderChartGridBar' } },
        // 饼图
        { i18nKey: 'app.otherMenu.pluginRenderChartGridPie', routerLink: { name: 'PluginRenderChartGridPie' } },
        // 饼图组
        { i18nKey: 'app.otherMenu.pluginRenderChartGridPies', routerLink: { name: 'PluginRenderChartGridPies' } }
      ]
    }
  ]
}
