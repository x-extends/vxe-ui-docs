import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const emptyRouteConfig: RouteRecordConfig = {
  path: 'empty',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentEmptyBase',
      component: () => import('@/views/empty/base/CodeExample.vue')
    },
    {
      path: 'icon',
      name: 'ComponentEmptyIcon',
      component: () => import('@/views/empty/icon/CodeExample.vue')
    },
    {
      path: 'status',
      name: 'ComponentEmptyStatus',
      component: () => import('@/views/empty/status/CodeExample.vue')
    },
    {
      path: 'imageUrl',
      name: 'ComponentEmptyImageUrl',
      component: () => import('@/views/empty/imageUrl/CodeExample.vue')
    }
  ]
}
