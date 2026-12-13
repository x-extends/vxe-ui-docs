import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const iconRouteConfig: RouteRecordConfig = {
  path: 'icon',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentIconSize',
      component: () => import('@/views/icon/size/CodeExample.vue')
    },
    {
      path: 'base',
      name: 'ComponentIconBase',
      component: () => import('@/views/icon/base/CodeExample.vue')
    },
    {
      path: 'animation',
      name: 'ComponentIconAnimation',
      component: () => import('@/views/icon/animation/CodeExample.vue')
    },
    {
      path: 'status',
      name: 'ComponentIconStatus',
      component: () => import('@/views/icon/status/CodeExample.vue')
    }
  ]
}
