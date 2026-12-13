import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const badgeRouteConfig: RouteRecordConfig = {
  path: 'badge',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentBadgeBase',
      component: () => import('@/views/badge/base/CodeExample.vue')
    },
    { path: 'size', name: 'ComponentBadgerSize', component: () => import('@/views/badge/size/CodeExample.vue') },
    { path: 'icon', name: 'ComponentBadgerIcon', component: () => import('@/views/badge/icon/CodeExample.vue') },
    {
      path: 'dot',
      name: 'ComponentBadgerDot',
      component: () => import('@/views/badge/dot/CodeExample.vue')
    }
  ]
}
