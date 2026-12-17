import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const anchorRouteConfig: RouteRecordConfig = {
  path: 'anchor',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentAnchorBase', component: () => import('@/views/anchor/base/CodeExample.vue') },
    { path: 'options', name: 'ComponentAnchorOptions', component: () => import('@/views/anchor/options/CodeExample.vue') }
  ]
}
