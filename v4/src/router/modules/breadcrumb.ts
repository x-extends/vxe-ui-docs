import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const breadcrumbRouteConfig: RouteRecordConfig = {
  path: 'breadcrumb',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentBreadcrumbBase', component: () => import('@/views/breadcrumb/base/CodeExample.vue') },
    { path: 'options', name: 'ComponentBreadcrumbOptions', component: () => import('@/views/breadcrumb/options/CodeExample.vue') }
  ]
}
