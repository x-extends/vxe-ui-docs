import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const alertRouteConfig: RouteRecordConfig = {
  path: 'alert',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentAlertBase', component: () => import('@/views/alert/base/CodeExample.vue') },
    { path: 'status', name: 'ComponentAlertStatus', component: () => import('@/views/alert/status/CodeExample.vue') },
    { path: 'icon', name: 'ComponentAlertIcon', component: () => import('@/views/alert/icon/CodeExample.vue') },
    { path: 'title', name: 'ComponentAlertTitle', component: () => import('@/views/alert/title/CodeExample.vue') },
    { path: 'close', name: 'ComponentAlertClose', component: () => import('@/views/alert/close/CodeExample.vue') }
  ]
}
