import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const textEllipsisRouteConfig: RouteRecordConfig = {
  path: 'text-ellipsis',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentTextEllipsisSize',
      component: () => import('@/views/text-ellipsis/size/CodeExample.vue')
    },
    {
      path: 'status',
      name: 'ComponentTextEllipsisStatus',
      component: () => import('@/views/text-ellipsis/status/CodeExample.vue')
    },
    {
      path: 'line-single',
      name: 'ComponentTextEllipsisIconLineSingle',
      component: () => import('@/views/text-ellipsis/line-single/CodeExample.vue')
    },
    {
      path: 'line-clamp',
      name: 'ComponentTextEllipsisLineClamp',
      component: () => import('@/views/text-ellipsis/line-clamp/CodeExample.vue')
    }
  ]
}
