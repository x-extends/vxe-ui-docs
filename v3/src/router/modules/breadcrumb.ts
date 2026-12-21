import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const breadcrumbRouteConfig: RouteRecordConfig = {
  path: 'breadcrumb',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentBreadcrumbBase', component: () => import('@/views/breadcrumb/base/CodeExample.vue') },
    { path: 'separator', name: 'ComponentBreadcrumbSeparator', component: () => import('@/views/breadcrumb/separator/CodeExample.vue') },
    { path: 'events', name: 'ComponentBreadcrumbEvents', component: () => import('@/views/breadcrumb/events/CodeExample.vue') },
    { path: 'routerLink', name: 'ComponentBreadcrumbRouterLink', component: () => import('@/views/breadcrumb/routerLink/CodeExample.vue') },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'default', name: 'ComponentBreadcrumbTemplateDefault', component: () => import('@/views/breadcrumb/template/default/CodeExample.vue') }
      ]
    },
    { path: 'options', name: 'ComponentBreadcrumbOptions', component: () => import('@/views/breadcrumb/options/CodeExample.vue') }
  ]
}
