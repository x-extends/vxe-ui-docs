import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const rateRouteConfig: RouteRecordConfig = {
  path: 'rate',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentRateBase', component: () => import('@/views/rate/base/CodeExample.vue') },
    { path: 'size', name: 'ComponentRateSize', component: () => import('@/views/rate/size/CodeExample.vue') },
    { path: 'status', name: 'ComponentRateStatus', component: () => import('@/views/rate/status/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentRateDisabled', component: () => import('@/views/rate/disabled/CodeExample.vue') },
    { path: 'max', name: 'ComponentRateMax', component: () => import('@/views/rate/max/CodeExample.vue') },
    { path: 'allowHalf', name: 'ComponentRateAllowHalf', component: () => import('@/views/rate/allowHalf/CodeExample.vue') },
    { path: 'clearable', name: 'ComponentRateClearable', component: () => import('@/views/rate/clearable/CodeExample.vue') },
    { path: 'showText', name: 'ComponentRateShowText', component: () => import('@/views/rate/showText/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentRatePermissionCode', component: () => import('@/views/rate/permissionCode/CodeExample.vue') }
  ]
}
