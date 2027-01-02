import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const pluginExportXlsxRouteConfig: RouteRecordConfig = {
  path: '/plugin-export-xlsx',
  component: PageLayout,
  children: [
    { path: 'install', redirect: { name: 'PluginExportXlsxStartNpmInstall' } },
    {
      path: 'start',
      component: RouteLayout,
      children: [
        { path: 'npmInstall', name: 'PluginExportXlsxStartNpmInstall', component: () => import('@/views/plugin-export-xlsx/start/NpmInstall.vue') },
        { path: 'cdnInstall', name: 'PluginExportXlsxStartCdnInstall', component: () => import('@/views/plugin-export-xlsx/start/CdnInstall.vue') }
      ]
    },
    {
      path: 'table',
      component: RouteLayout,
      children: [
        { path: 'export', name: 'PluginExportXlsxTableExport', component: () => import('@/views/plugin-export-xlsx/table/export/CodeExample.vue') },
        { path: 'import', name: 'PluginExportXlsxTableImport', component: () => import('@/views/plugin-export-xlsx/table/import/CodeExample.vue') },
        { path: 'cellType', name: 'PluginExportXlsxTableCellType', component: () => import('@/views/plugin-export-xlsx/table/cellType/CodeExample.vue') },
        { path: 'format', name: 'PluginExportXlsxTableFormat', component: () => import('@/views/plugin-export-xlsx/table/format/CodeExample.vue') },
        { path: 'template', name: 'PluginExportXlsxTableTemplate', component: () => import('@/views/plugin-export-xlsx/table/template/CodeExample.vue') },
        { path: 'toolbar', name: 'PluginExportXlsxTableToolbar', component: () => import('@/views/plugin-export-xlsx/table/toolbar/CodeExample.vue') },
        { path: 'advanced', name: 'PluginExportXlsxTableAdvanced', component: () => import('@/views/plugin-export-xlsx/table/advanced/CodeExample.vue') },
        { path: 'openImport', name: 'PluginExportXlsxTableOpenImport', component: () => import('@/views/plugin-export-xlsx/table/openImport/CodeExample.vue') },
        { path: 'hideCol', name: 'PluginExportXlsxTableHideCol', component: () => import('@/views/plugin-export-xlsx/table/hideCol/CodeExample.vue') },
        { path: 'scroll', name: 'PluginExportXlsxTableScroll', component: () => import('@/views/plugin-export-xlsx/table/scroll/CodeExample.vue') },
        {
          path: 'sheetMethod',
          component: RouteLayout,
          children: [
            { path: 'border', name: 'PluginExportXlsxTableSheetMethodBorder', component: () => import('@/views/plugin-export-xlsx/table/sheetMethod/border/CodeExample.vue') },
            { path: 'font', name: 'PluginExportXlsxTableSheetMethodFont', component: () => import('@/views/plugin-export-xlsx/table/sheetMethod/font/CodeExample.vue') },
            { path: 'headerBackground', name: 'PluginExportXlsxTableSheetMethodHeaderBackground', component: () => import('@/views/plugin-export-xlsx/table/sheetMethod/headerBackground/CodeExample.vue') },
            { path: 'cellWidth', name: 'PluginExportXlsxTableSheetMethodCellWidth', component: () => import('@/views/plugin-export-xlsx/table/sheetMethod/cellWidth/CodeExample.vue') },
            { path: 'cellHeight', name: 'PluginExportXlsxTableSheetMethodCellHeight', component: () => import('@/views/plugin-export-xlsx/table/sheetMethod/cellHeight/CodeExample.vue') },
            { path: 'hyperlink', name: 'PluginExportXlsxTableSheetMethodHyperlink', component: () => import('@/views/plugin-export-xlsx/table/sheetMethod/hyperlink/CodeExample.vue') },
            { path: 'image', name: 'PluginExportXlsxTableSheetMethodImage', component: () => import('@/views/plugin-export-xlsx/table/sheetMethod/image/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'grid',
      component: RouteLayout,
      children: [
        { path: 'export', name: 'PluginExportXlsxGridExport', component: () => import('@/views/plugin-export-xlsx/grid/export/CodeExample.vue') },
        { path: 'import', name: 'PluginExportXlsxGridImport', component: () => import('@/views/plugin-export-xlsx/grid/import/CodeExample.vue') },
        { path: 'format', name: 'PluginExportXlsxGridFormat', component: () => import('@/views/plugin-export-xlsx/grid/format/CodeExample.vue') },
        { path: 'template', name: 'PluginExportXlsxGridTemplate', component: () => import('@/views/plugin-export-xlsx/grid/template/CodeExample.vue') },
        { path: 'cellType', name: 'PluginExportXlsxGridCellType', component: () => import('@/views/plugin-export-xlsx/grid/cellType/CodeExample.vue') },
        { path: 'toolbar', name: 'PluginExportXlsxGridToolbar', component: () => import('@/views/plugin-export-xlsx/grid/toolbar/CodeExample.vue') },
        { path: 'advanced', name: 'PluginExportXlsxGridAdvanced', component: () => import('@/views/plugin-export-xlsx/grid/advanced/CodeExample.vue') },
        { path: 'openImport', name: 'PluginExportXlsxGridOpenImport', component: () => import('@/views/plugin-export-xlsx/grid/openImport/CodeExample.vue') },
        { path: 'hideCol', name: 'PluginExportXlsxGridHideCol', component: () => import('@/views/plugin-export-xlsx/grid/hideCol/CodeExample.vue') },
        { path: 'scroll', name: 'PluginExportXlsxGridScroll', component: () => import('@/views/plugin-export-xlsx/grid/scroll/CodeExample.vue') },
        {
          path: 'sheetMethod',
          component: RouteLayout,
          children: [
            { path: 'border', name: 'PluginExportXlsxGridSheetMethodBorder', component: () => import('@/views/plugin-export-xlsx/grid/sheetMethod/border/CodeExample.vue') },
            { path: 'font', name: 'PluginExportXlsxGridSheetMethodFont', component: () => import('@/views/plugin-export-xlsx/grid/sheetMethod/font/CodeExample.vue') },
            { path: 'headerBackground', name: 'PluginExportXlsxGridSheetMethodHeaderBackground', component: () => import('@/views/plugin-export-xlsx/grid/sheetMethod/headerBackground/CodeExample.vue') },
            { path: 'cellWidth', name: 'PluginExportXlsxGridSheetMethodCellWidth', component: () => import('@/views/plugin-export-xlsx/grid/sheetMethod/cellWidth/CodeExample.vue') },
            { path: 'cellHeight', name: 'PluginExportXlsxGridSheetMethodCellHeight', component: () => import('@/views/plugin-export-xlsx/grid/sheetMethod/cellHeight/CodeExample.vue') },
            { path: 'hyperlink', name: 'PluginExportXlsxGridSheetMethodHyperlink', component: () => import('@/views/plugin-export-xlsx/grid/sheetMethod/hyperlink/CodeExample.vue') },
            { path: 'image', name: 'PluginExportXlsxGridSheetMethodImage', component: () => import('@/views/plugin-export-xlsx/grid/sheetMethod/image/CodeExample.vue') }
          ]
        }
      ]
    }
  ]
}
