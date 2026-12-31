import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const sliderRouteConfig: RouteRecordConfig = {
  path: 'slider',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentSliderSize', component: () => import('@/views/slider/size/CodeExample.vue') },
    { path: 'base', name: 'ComponentSliderBase', component: () => import('@/views/slider/base/CodeExample.vue') },
    { path: 'status', name: 'ComponentSliderStatus', component: () => import('@/views/slider/status/CodeExample.vue') },
    { path: 'readonly', name: 'ComponentSliderReadonly', component: () => import('@/views/slider/readonly/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentSliderDisabled', component: () => import('@/views/slider/disabled/CodeExample.vue') },
    { path: 'range', name: 'ComponentSliderRange', component: () => import('@/views/slider/range/CodeExample.vue') },
    { path: 'value', name: 'ComponentSliderValue', component: () => import('@/views/slider/value/CodeExample.vue') },
    { path: 'immediate', name: 'ComponentSliderImmediate', component: () => import('@/views/slider/immediate/CodeExample.vue') },
    { path: 'showTip', name: 'ComponentSliderShowTip', component: () => import('@/views/slider/showTip/CodeExample.vue') },
    { path: 'marks', name: 'ComponentSliderMarks', component: () => import('@/views/slider/marks/CodeExample.vue') },
    { path: 'input', name: 'ComponentSliderInput', component: () => import('@/views/slider/input/CodeExample.vue') },
    { path: 'formatTooltip', name: 'ComponentSliderFormatTooltip', component: () => import('@/views/slider/formatTooltip/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentSliderPermissionCode', component: () => import('@/views/slider/permissionCode/CodeExample.vue') }
  ]
}
