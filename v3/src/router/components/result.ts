import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const resultRouteConfig: RouteRecordConfig = {
  path: 'result',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentResultBase', component: () => import('@/views/result/base/CodeExample.vue') },
    { path: 'icon', name: 'ComponentResultIcon', component: () => import('@/views/result/icon/CodeExample.vue') },
    { path: 'type', name: 'ComponentResultType', component: () => import('@/views/result/type/CodeExample.vue') },
    { path: 'status', name: 'ComponentResultStatus', component: () => import('@/views/result/status/CodeExample.vue') },
    { path: 'imageUrl', name: 'ComponentResultImageUrl', component: () => import('@/views/result/imageUrl/CodeExample.vue') },
    { path: 'extra', name: 'ComponentResultExtra', component: () => import('@/views/result/extra/CodeExample.vue') }
  ]
}
