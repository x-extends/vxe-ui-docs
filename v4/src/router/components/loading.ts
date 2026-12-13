import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const loadingRouteConfig: RouteRecordConfig = {
  path: 'loading',
  component: RouteLayout,
  children: [
    {
      path: 'global',
      name: 'ComponentLoadingGlobalLoading',
      component: () => import('@/views/loading/global/loading/CodeExample.vue')
    },
    {
      path: 'base',
      name: 'ComponentLoadingBase',
      component: () => import('@/views/loading/base/CodeExample.vue')
    },
    {
      path: 'status',
      name: 'ComponentLoadingStatus',
      component: () => import('@/views/loading/status/CodeExample.vue')
    },
    {
      path: 'icon',
      name: 'ComponentLoadingIcon',
      component: () => import('@/views/loading/icon/CodeExample.vue')
    },
    {
      path: 'text',
      name: 'ComponentLoadingText',
      component: () => import('@/views/loading/text/CodeExample.vue')
    },
    {
      path: 'template',
      name: 'ComponentLoadingTemplate',
      component: () => import('@/views/loading/template/CodeExample.vue')
    }
  ]
}
