import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const textRouteConfig: RouteRecordConfig = {
  path: 'text',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentTextSize',
      component: () => import('@/views/text/size/CodeExample.vue')
    },
    {
      path: 'status',
      name: 'ComponentTextStatus',
      component: () => import('@/views/text/status/CodeExample.vue')
    },
    {
      path: 'loading',
      name: 'ComponentTextLoading',
      component: () => import('@/views/text/loading/CodeExample.vue')
    },
    {
      path: 'icon',
      name: 'ComponentTextIcon',
      component: () => import('@/views/text/icon/CodeExample.vue')
    },
    {
      path: 'suffixIcon',
      name: 'ComponentTextSuffixIcon',
      component: () => import('@/views/text/suffixIcon/CodeExample.vue')
    },
    {
      path: 'clickToCopy',
      name: 'ComponentTextClickToCopy',
      component: () => import('@/views/text/clickToCopy/CodeExample.vue')
    }
  ]
}
