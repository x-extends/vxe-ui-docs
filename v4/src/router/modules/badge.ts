import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const badgeRouteConfig: RouteRecordConfig = {
  path: 'badge',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentBadgeBase', component: () => import('@/views/badge/base/CodeExample.vue') },
    { path: 'size', name: 'ComponentBadgeSize', component: () => import('@/views/badge/size/CodeExample.vue') },
    { path: 'icon', name: 'ComponentBadgeIcon', component: () => import('@/views/badge/icon/CodeExample.vue') },
    { path: 'dot', name: 'ComponentBadgeDot', component: () => import('@/views/badge/dot/CodeExample.vue') },
    { path: 'text', name: 'ComponentBadgeText', component: () => import('@/views/badge/text/CodeExample.vue') }
  ]
}
