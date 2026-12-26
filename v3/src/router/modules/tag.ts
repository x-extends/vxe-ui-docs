import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const tagRouteConfig: RouteRecordConfig = {
  path: 'tag',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentTagSize', component: () => import('@/views/tag/size/CodeExample.vue') },
    { path: 'status', name: 'ComponentTagStatus', component: () => import('@/views/tag/status/CodeExample.vue') },
    { path: 'round', name: 'ComponentTagRound', component: () => import('@/views/tag/round/CodeExample.vue') },
    { path: 'icon', name: 'ComponentTagIcon', component: () => import('@/views/tag/icon/CodeExample.vue') },
    { path: 'border', name: 'ComponentTagBorder', component: () => import('@/views/tag/border/CodeExample.vue') },
    { path: 'loading', name: 'ComponentTagLoading', component: () => import('@/views/tag/loading/CodeExample.vue') },
    { path: 'color', name: 'ComponentTagColor', component: () => import('@/views/tag/color/CodeExample.vue') },
    { path: 'closable', name: 'ComponentTagClosable', component: () => import('@/views/tag/closable/CodeExample.vue') },
    { path: 'events', name: 'ComponentTagEvents', component: () => import('@/views/tag/events/CodeExample.vue') },
    { path: 'other', name: 'ComponentTagOther', component: () => import('@/views/tag/other/CodeExample.vue') },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'default', name: 'ComponentTagTemplateDefault', component: () => import('@/views/tag/template/default/CodeExample.vue') },
        { path: 'icon', name: 'ComponentTagTemplateIcon', component: () => import('@/views/tag/template/icon/CodeExample.vue') },
        { path: 'closeIcon', name: 'ComponentTagTemplateCloseIcon', component: () => import('@/views/tag/template/closeIcon/CodeExample.vue') }
      ]
    },
    { path: 'permissionCode', name: 'ComponentTagPermissionCode', component: () => import('@/views/tag/permissionCode/CodeExample.vue') }
  ]
}
