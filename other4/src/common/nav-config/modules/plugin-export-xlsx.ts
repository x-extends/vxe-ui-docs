import { NavVO } from '@/common/nav'

export const pluginExportXlsxNavConfig: NavVO = {
  // 第三方插件 - 导入/导出 XLSX
  i18nKey: 'app.otherNames.pluginExportXlsx',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // NPM 安装插件
        { i18nKey: 'app.otherMenu.pluginExportXlsxStartNpmInstall', routerLink: { name: 'PluginExportXlsxStartNpmInstall' } },
        // CDN 安装插件
        { i18nKey: 'app.otherMenu.pluginExportXlsxStartCdnInstall', routerLink: { name: 'PluginExportXlsxStartCdnInstall' } }
      ]
    },
    {
      // Table 基础表格
      i18nKey: 'app.otherMenu.pluginTableBase',
      children: [
        // 导出 XLSX 文件
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableExport', routerLink: { name: 'PluginExportXlsxTableExport' } },
        // 导入 XLSX 格式
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableImport', routerLink: { name: 'PluginExportXlsxTableImport' } },
        // 单元格数据类型
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableCellType', routerLink: { name: 'PluginExportXlsxTableCellType' } },
        // 格式化单元格内容
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableFormat', routerLink: { name: 'PluginExportXlsxTableFormat' } },
        // 导出插槽模板内容
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableTemplate', routerLink: { name: 'PluginExportXlsxTableTemplate' } },
        // 使用工具栏
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableToolbar', routerLink: { name: 'PluginExportXlsxTableToolbar' } },
        // 高级导出
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableAdvanced', routerLink: { name: 'PluginExportXlsxTableAdvanced' } },
        // 高级导入
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableOpenImport', routerLink: { name: 'PluginExportXlsxTableOpenImport' } },
        // 导出隐藏列
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableHideCol', routerLink: { name: 'PluginExportXlsxTableHideCol' } },
        // 大数据量导出
        { i18nKey: 'app.otherMenu.pluginExportXlsxTableScroll', routerLink: { name: 'PluginExportXlsxTableScroll' } },
        {
          // 自定义样式
          i18nKey: 'app.otherMenu.pluginCustomStyle',
          children: [
            // 边框
            { i18nKey: 'app.otherMenu.pluginExportXlsxTableSheetMethodBorder', routerLink: { name: 'PluginExportXlsxTableSheetMethodBorder' } },
            // 字体
            { i18nKey: 'app.otherMenu.pluginExportXlsxTableSheetMethodFont', routerLink: { name: 'PluginExportXlsxTableSheetMethodFont' } },
            // 表头背景
            { i18nKey: 'app.otherMenu.pluginExportXlsxTableSheetMethodHeaderBackground', routerLink: { name: 'PluginExportXlsxTableSheetMethodHeaderBackground' } },
            // 列宽
            { i18nKey: 'app.otherMenu.pluginExportXlsxTableSheetMethodCellWidth', routerLink: { name: 'PluginExportXlsxTableSheetMethodCellWidth' } },
            // 行高
            { i18nKey: 'app.otherMenu.pluginExportXlsxTableSheetMethodCellHeight', routerLink: { name: 'PluginExportXlsxTableSheetMethodCellHeight' } },
            // 超链接
            { i18nKey: 'app.otherMenu.pluginExportXlsxTableSheetMethodHyperlink', routerLink: { name: 'PluginExportXlsxTableSheetMethodHyperlink' } },
            // 添加图片
            { i18nKey: 'app.otherMenu.pluginExportXlsxTableSheetMethodImage', routerLink: { name: 'PluginExportXlsxTableSheetMethodImage' } }
          ]
        }
      ]
    },
    {
      // Grid 配置式表格
      i18nKey: 'app.otherMenu.pluginGrid',
      children: [
        // 导出 XLSX 文件
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridExport', routerLink: { name: 'PluginExportXlsxGridExport' } },
        // 导入 XLSX 格式
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridImport', routerLink: { name: 'PluginExportXlsxGridImport' } },
        // 单元格数据类型
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridCellType', routerLink: { name: 'PluginExportXlsxGridCellType' } },
        // 格式化单元格内容
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridFormat', routerLink: { name: 'PluginExportXlsxGridFormat' } },
        // 导出插槽模板内容
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridTemplate', routerLink: { name: 'PluginExportXlsxGridTemplate' } },
        // 使用工具栏
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridToolbar', routerLink: { name: 'PluginExportXlsxGridToolbar' } },
        // 高级导出
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridAdvanced', routerLink: { name: 'PluginExportXlsxGridAdvanced' } },
        // 高级导入
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridOpenImport', routerLink: { name: 'PluginExportXlsxGridOpenImport' } },
        // 导出隐藏列
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridHideCol', routerLink: { name: 'PluginExportXlsxGridHideCol' } },
        // 大数据量导出
        { i18nKey: 'app.otherMenu.pluginExportXlsxGridScroll', routerLink: { name: 'PluginExportXlsxGridScroll' } },
        {
          // 自定义样式
          i18nKey: 'app.otherMenu.pluginCustomStyle',
          children: [
            // 边框
            { i18nKey: 'app.otherMenu.pluginExportXlsxGridSheetMethodBorder', routerLink: { name: 'PluginExportXlsxGridSheetMethodBorder' } },
            // 字体
            { i18nKey: 'app.otherMenu.pluginExportXlsxGridSheetMethodFont', routerLink: { name: 'PluginExportXlsxGridSheetMethodFont' } },
            // 表头背景
            { i18nKey: 'app.otherMenu.pluginExportXlsxGridSheetMethodHeaderBackground', routerLink: { name: 'PluginExportXlsxGridSheetMethodHeaderBackground' } },
            // 列宽
            { i18nKey: 'app.otherMenu.pluginExportXlsxGridSheetMethodCellWidth', routerLink: { name: 'PluginExportXlsxGridSheetMethodCellWidth' } },
            // 行高
            { i18nKey: 'app.otherMenu.pluginExportXlsxGridSheetMethodCellHeight', routerLink: { name: 'PluginExportXlsxGridSheetMethodCellHeight' } },
            // 超链接
            { i18nKey: 'app.otherMenu.pluginExportXlsxGridSheetMethodHyperlink', routerLink: { name: 'PluginExportXlsxGridSheetMethodHyperlink' } },
            // 添加图片
            { i18nKey: 'app.otherMenu.pluginExportXlsxGridSheetMethodImage', routerLink: { name: 'PluginExportXlsxGridSheetMethodImage' } }
          ]
        }
      ]
    }
  ]
}
