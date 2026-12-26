import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const alertRouteConfig: RouteRecordConfig = {
  path: 'alert',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentAlertBase', component: () => import('@/views/alert/base/CodeExample.vue') },
    { path: 'size', name: 'ComponentAlertSize', component: () => import('@/views/alert/size/CodeExample.vue') },
    { path: 'status', name: 'ComponentAlertStatus', component: () => import('@/views/alert/status/CodeExample.vue') },
    { path: 'icon', name: 'ComponentAlertIcon', component: () => import('@/views/alert/icon/CodeExample.vue') },
    { path: 'title', name: 'ComponentAlertTitle', component: () => import('@/views/alert/title/CodeExample.vue') },
    { path: 'close', name: 'ComponentAlertClose', component: () => import('@/views/alert/close/CodeExample.vue') },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'title', name: 'ComponentAlertTemplateTitle', component: () => import('@/views/alert/template/title/CodeExample.vue') },
        { path: 'default', name: 'ComponentAlertTemplateDefault', component: () => import('@/views/alert/template/default/CodeExample.vue') },
        { path: 'icon', name: 'ComponentAlertTemplateIcon', component: () => import('@/views/alert/template/icon/CodeExample.vue') }
      ]
    },
    { path: 'permissionCode', name: 'ComponentAlertPermissionCode', component: () => import('@/views/alert/permissionCode/CodeExample.vue') }
  ]
}
