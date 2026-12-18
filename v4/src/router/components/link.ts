import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const linkRouteConfig: RouteRecordConfig = {
  path: 'link',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentLinkSize', component: () => import('@/views/link/size/CodeExample.vue') },
    { path: 'status', name: 'ComponentLinkStatus', component: () => import('@/views/link/status/CodeExample.vue') },
    { path: 'icon', name: 'ComponentLinkIcon', component: () => import('@/views/link/icon/CodeExample.vue') },
    { path: 'underline', name: 'ComponentLinkUnderline', component: () => import('@/views/link/underline/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentLinkDisabled', component: () => import('@/views/link/disabled/CodeExample.vue') },
    { path: 'href', name: 'ComponentLinkHref', component: () => import('@/views/link/href/CodeExample.vue') },
    { path: 'router', name: 'ComponentLinkRouter', component: () => import('@/views/link/router/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentLinkPermissionCode', component: () => import('@/views/link/permissionCode/CodeExample.vue') },
    { path: 'events', name: 'ComponentLinkEvents', component: () => import('@/views/link/events/CodeExample.vue') },
    { path: 'template', name: 'ComponentLinkTemplate', component: () => import('@/views/link/template/CodeExample.vue') }
  ]
}
