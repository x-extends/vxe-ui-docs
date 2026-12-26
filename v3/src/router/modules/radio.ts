import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const radioRouteConfig: RouteRecordConfig = {
  path: 'radio',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentRadioSize', component: () => import('@/views/radio/size/CodeExample.vue') },
    { path: 'value', name: 'ComponentRadioValue', component: () => import('@/views/radio/value/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentRadioDisabled', component: () => import('@/views/radio/disabled/CodeExample.vue') },
    { path: 'strict', name: 'ComponentRadioStrict', component: () => import('@/views/radio/strict/CodeExample.vue') },
    { path: 'group', name: 'ComponentRadioGroup', component: () => import('@/views/radio/group/CodeExample.vue') },
    { path: 'button', name: 'ComponentRadioButton', component: () => import('@/views/radio/button/CodeExample.vue') },
    { path: 'vertical', name: 'ComponentRadioVertical', component: () => import('@/views/radio/vertical/CodeExample.vue') },
    { path: 'buttonStatus', name: 'ComponentRadioButtonStatus', component: () => import('@/views/radio/buttonStatus/CodeExample.vue') },
    { path: 'buttonDisabled', name: 'ComponentRadioButtonDisabled', component: () => import('@/views/radio/buttonDisabled/CodeExample.vue') },
    { path: 'buttonIcon', name: 'ComponentRadioButtonIcon', component: () => import('@/views/radio/buttonIcon/CodeExample.vue') },
    { path: 'options', name: 'ComponentRadioOptions', component: () => import('@/views/radio/options/CodeExample.vue') },
    { path: 'defaultValue', name: 'ComponentRadioDefaultValue', component: () => import('@/views/radio/defaultValue/CodeExample.vue') },
    { path: 'template', name: 'ComponentRadioTemplate', component: () => import('@/views/radio/template/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentRadioPermissionCode', component: () => import('@/views/radio/permissionCode/CodeExample.vue') }
  ]
}
