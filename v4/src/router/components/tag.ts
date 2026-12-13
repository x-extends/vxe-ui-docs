import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const tagRouteConfig: RouteRecordConfig = {
  path: 'tag',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentTagSize',
      component: () => import('@/views/tag/size/CodeExample.vue')
    },
    {
      path: 'status',
      name: 'ComponentTagStatus',
      component: () => import('@/views/tag/status/CodeExample.vue')
    },
    {
      path: 'round',
      name: 'ComponentTagRound',
      component: () => import('@/views/tag/round/CodeExample.vue')
    },
    {
      path: 'icon',
      name: 'ComponentTagIcon',
      component: () => import('@/views/tag/icon/CodeExample.vue')
    },
    { path: 'border', name: 'ComponentTagBorder', component: () => import('@/views/tag/border/CodeExample.vue') },
    { path: 'loading', name: 'ComponentTagLoading', component: () => import('@/views/tag/loading/CodeExample.vue') },
    { path: 'color', name: 'ComponentTagColor', component: () => import('@/views/tag/color/CodeExample.vue') },
    { path: 'closable', name: 'ComponentTagClosable', component: () => import('@/views/tag/closable/CodeExample.vue') }
  ]
}
