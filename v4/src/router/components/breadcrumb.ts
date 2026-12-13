import { RouteRecordConfig } from '../conf'

export const breadcrumbRouteConfig: RouteRecordConfig = {
  path: 'breadcrumb',
  name: 'ComponentBreadcrumb',
  component: () => import('@/views/breadcrumb/CodeExample.vue')
}
