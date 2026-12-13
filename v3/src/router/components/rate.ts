import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const rateRouteConfig: RouteRecordConfig = {
  path: 'rate',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentRateSize',
      component: () => import('@/views/rate/size/CodeExample.vue')
    },
    {
      path: 'status',
      name: 'ComponentRateStatus',
      component: () => import('@/views/rate/status/CodeExample.vue')
    },
    {
      path: 'disabled',
      name: 'ComponentRateDisabled',
      component: () => import('@/views/rate/disabled/CodeExample.vue')
    }
  ]
}
