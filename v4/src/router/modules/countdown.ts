import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const countdownRouteConfig: RouteRecordConfig = {
  path: 'countdown',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentCountdownSize', component: () => import('@/views/countdown/size/CodeExample.vue') },
    { path: 'base', name: 'ComponentCountdownBase', component: () => import('@/views/countdown/base/CodeExample.vue') },
    { path: 'format', name: 'ComponentCountdownFormat', component: () => import('@/views/countdown/format/CodeExample.vue') },
    { path: 'prefix-suffix', name: 'ComponentCountdownPrefixSuffix', component: () => import('@/views/countdown/prefix-suffix/CodeExample.vue') },
    { path: 'events', name: 'ComponentCountdownEvents', component: () => import('@/views/countdown/events/CodeExample.vue') },
    { path: 'template', name: 'ComponentCountdownTemplate', component: () => import('@/views/countdown/template/CodeExample.vue') }
  ]
}
