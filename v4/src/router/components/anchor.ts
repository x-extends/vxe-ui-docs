import { RouteRecordConfig } from '../conf'

export const anchorRouteConfig: RouteRecordConfig = {
  path: 'anchor',
  name: 'ComponentAnchor',
  component: () => import('@/views/anchor/CodeExample.vue')
}
