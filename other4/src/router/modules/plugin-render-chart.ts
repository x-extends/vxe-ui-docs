import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const pluginRenderChartRouteConfig: RouteRecordConfig = {
  path: '/plugin-render-chart',
  component: PageLayout,
  children: [
    { path: 'install', redirect: { name: 'PluginRenderChartStartNpmInstall' } },
    {
      path: 'start',
      component: RouteLayout,
      children: [
        { path: 'npmInstall', name: 'PluginRenderChartStartNpmInstall', component: () => import('@/views/plugin-render-chart/start/NpmInstall.vue') },
        { path: 'cdnInstall', name: 'PluginRenderChartStartCdnInstall', component: () => import('@/views/plugin-render-chart/start/CdnInstall.vue') }
      ]
    },
    {
      path: 'table',
      component: RouteLayout,
      children: [
        { path: 'rate', name: 'PluginRenderChartTableRate', component: () => import('@/views/plugin-render-chart/table/rate/CodeExample.vue') },
        { path: 'progress', name: 'PluginRenderChartTableProgress', component: () => import('@/views/plugin-render-chart/table/progress/CodeExample.vue') },
        { path: 'bar', name: 'PluginRenderChartTableBar', component: () => import('@/views/plugin-render-chart/table/bar/CodeExample.vue') },
        { path: 'pie', name: 'PluginRenderChartTablePie', component: () => import('@/views/plugin-render-chart/table/pie/CodeExample.vue') },
        { path: 'pies', name: 'PluginRenderChartTablePies', component: () => import('@/views/plugin-render-chart/table/pies/CodeExample.vue') }
      ]
    },
    {
      path: 'grid',
      component: RouteLayout,
      children: [
        { path: 'rate', name: 'PluginRenderChartGridRate', component: () => import('@/views/plugin-render-chart/grid/rate/CodeExample.vue') },
        { path: 'progress', name: 'PluginRenderChartGridProgress', component: () => import('@/views/plugin-render-chart/grid/progress/CodeExample.vue') },
        { path: 'bar', name: 'PluginRenderChartGridBar', component: () => import('@/views/plugin-render-chart/grid/bar/CodeExample.vue') },
        { path: 'pie', name: 'PluginRenderChartGridPie', component: () => import('@/views/plugin-render-chart/grid/pie/CodeExample.vue') },
        { path: 'pies', name: 'PluginRenderChartGridPies', component: () => import('@/views/plugin-render-chart/grid/pies/CodeExample.vue') }
      ]
    }
  ]
}
