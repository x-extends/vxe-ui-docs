import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const pluginExportPdfRouteConfig: RouteRecordConfig = {
  path: '/plugin-export-pdf',
  component: PageLayout,
  children: [
    { path: 'install', redirect: { name: 'PluginExportPdfStartNpmInstall' } },
    {
      path: 'start',
      component: RouteLayout,
      children: [
        { path: 'npmInstall', name: 'PluginExportPdfStartNpmInstall', component: () => import('@/views/plugin-export-pdf/start/NpmInstall.vue') },
        { path: 'cdnInstall', name: 'PluginExportPdfStartCdnInstall', component: () => import('@/views/plugin-export-pdf/start/CdnInstall.vue') }
      ]
    },
    {
      path: 'table',
      component: RouteLayout,
      children: [
        { path: 'export', name: 'PluginExportPdfTableExport', component: () => import('@/views/plugin-export-pdf/table/export/CodeExample.vue') },
        { path: 'toolbar', name: 'PluginExportPdfTableToolbar', component: () => import('@/views/plugin-export-pdf/table/toolbar/CodeExample.vue') },
        { path: 'advanced', name: 'PluginExportPdfTableAdvanced', component: () => import('@/views/plugin-export-pdf/table/advanced/CodeExample.vue') }
      ]
    },
    {
      path: 'grid',
      component: RouteLayout,
      children: [
        { path: 'export', name: 'PluginExportPdfGridExport', component: () => import('@/views/plugin-export-pdf/grid/export/CodeExample.vue') },
        { path: 'toolbar', name: 'PluginExportPdfGridToolbar', component: () => import('@/views/plugin-export-pdf/grid/toolbar/CodeExample.vue') },
        { path: 'advanced', name: 'PluginExportPdfGridAdvanced', component: () => import('@/views/plugin-export-pdf/grid/advanced/CodeExample.vue') }
      ]
    }
  ]
}
