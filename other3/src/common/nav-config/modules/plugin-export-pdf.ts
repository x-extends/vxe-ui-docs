import { NavVO } from '@/common/nav'

export const pluginExportPdfNavConfig: NavVO = {
  // 第三方插件 - 导出 PDF
  i18nKey: 'app.otherNames.pluginExportPdf',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // NPM 安装插件
        { i18nKey: 'app.otherMenu.pluginExportPdfStartNpmInstall', routerLink: { name: 'PluginExportPdfStartNpmInstall' } },
        // CDN 安装插件
        { i18nKey: 'app.otherMenu.pluginExportPdfStartCdnInstall', routerLink: { name: 'PluginExportPdfStartCdnInstall' } }
      ]
    },
    {
      // Table 基础表格
      i18nKey: 'app.otherMenu.pluginTableBase',
      children: [
        // 导出 PDF 文件
        { i18nKey: 'app.otherMenu.pluginExportPdfTableExport', routerLink: { name: 'PluginExportPdfTableExport' } },
        // 使用工具栏
        { i18nKey: 'app.otherMenu.pluginExportPdfTableToolbar', routerLink: { name: 'PluginExportPdfTableToolbar' } },
        // 高级导出
        { i18nKey: 'app.otherMenu.pluginExportPdfTableAdvanced', routerLink: { name: 'PluginExportPdfTableAdvanced' } }
      ]
    },
    {
      // Grid 配置式表格
      i18nKey: 'app.otherMenu.pluginGrid',
      children: [
        // 导出 PDF 文件
        { i18nKey: 'app.otherMenu.pluginExportPdfGridExport', routerLink: { name: 'PluginExportPdfGridExport' } },
        // 使用工具栏
        { i18nKey: 'app.otherMenu.pluginExportPdfGridToolbar', routerLink: { name: 'PluginExportPdfGridToolbar' } },
        // 高级导出
        { i18nKey: 'app.otherMenu.pluginExportPdfGridAdvanced', routerLink: { name: 'PluginExportPdfGridAdvanced' } }
      ]
    }
  ]
}
