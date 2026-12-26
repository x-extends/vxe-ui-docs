import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const switchRouteConfig: RouteRecordConfig = {
  path: 'switch',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentSwitchBase', component: () => import('@/views/switch/base/CodeExample.vue') },
    { path: 'size', name: 'ComponentSwitchSize', component: () => import('@/views/switch/size/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentSwitchDisabled', component: () => import('@/views/switch/disabled/CodeExample.vue') },
    { path: 'label', name: 'ComponentSwitchLabel', component: () => import('@/views/switch/label/CodeExample.vue') },
    { path: 'value', name: 'ComponentSwitchValue', component: () => import('@/views/switch/value/CodeExample.vue') },
    { path: 'icon', name: 'ComponentSwitchIcon', component: () => import('@/views/switch/icon/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentSwitchPermissionCode', component: () => import('@/views/switch/permissionCode/CodeExample.vue') }
  ]
}
