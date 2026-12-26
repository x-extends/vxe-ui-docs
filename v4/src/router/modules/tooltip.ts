import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const tooltipRouteConfig: RouteRecordConfig = {
  path: 'tooltip',
  component: RouteLayout,
  children: [
    {
      path: 'global',
      component: RouteLayout,
      children: [
        { path: 'tooltip', name: 'ComponentTooltipGlobalTooltip', component: () => import('@/views/tooltip/global/tooltip/CodeExample.vue') }
      ]
    },
    { path: 'trigger', name: 'ComponentTooltipTrigger', component: () => import('@/views/tooltip/trigger/CodeExample.vue') },
    { path: 'enterable', name: 'ComponentTooltipEnterable', component: () => import('@/views/tooltip/enterable/CodeExample.vue') },
    { path: 'style', name: 'ComponentTooltipStyle', component: () => import('@/views/tooltip/style/CodeExample.vue') },
    { path: 'html', name: 'ComponentTooltipHtml', component: () => import('@/views/tooltip/html/CodeExample.vue') },
    { path: 'manual', name: 'ComponentTooltipManual', component: () => import('@/views/tooltip/manual/CodeExample.vue') },
    { path: 'single', name: 'ComponentTooltipSingle', component: () => import('@/views/tooltip/single/CodeExample.vue') },
    { path: 'table', name: 'ComponentTooltipTable', component: () => import('@/views/tooltip/table/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentTooltipPermissionCode', component: () => import('@/views/tooltip/permissionCode/CodeExample.vue') }
  ]
}
