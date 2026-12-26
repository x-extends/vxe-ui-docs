import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const tipRouteConfig: RouteRecordConfig = {
  path: 'tip',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentTipBase', component: () => import('@/views/tip/base/CodeExample.vue') },
    { path: 'status', name: 'ComponentTipStatus', component: () => import('@/views/tip/status/CodeExample.vue') },
    { path: 'icon', name: 'ComponentTipIcon', component: () => import('@/views/tip/icon/CodeExample.vue') },
    { path: 'title', name: 'ComponentTipTitle', component: () => import('@/views/tip/title/CodeExample.vue') },
    { path: 'close', name: 'ComponentTipClose', component: () => import('@/views/tip/close/CodeExample.vue') }
  ]
}
