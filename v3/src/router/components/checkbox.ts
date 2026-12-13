import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const checkboxRouteConfig: RouteRecordConfig = {
  path: 'checkbox',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentCheckboxSize',
      component: () => import('@/views/checkbox/size/CodeExample.vue')
    },
    {
      path: 'indeterminate',
      name: 'ComponentCheckboxIndeterminate',
      component: () => import('@/views/checkbox/indeterminate/CodeExample.vue')
    },
    {
      path: 'disabled',
      name: 'ComponentCheckboxDisabled',
      component: () => import('@/views/checkbox/disabled/CodeExample.vue')
    },
    {
      path: 'value',
      name: 'ComponentCheckboxValue',
      component: () => import('@/views/checkbox/value/CodeExample.vue')
    },
    {
      path: 'group',
      name: 'ComponentCheckboxGroup',
      component: () => import('@/views/checkbox/group/CodeExample.vue')
    },
    {
      path: 'button',
      name: 'ComponentCheckboxButton',
      component: () => import('@/views/checkbox/button/CodeExample.vue')
    },
    { path: 'vertical', name: 'ComponentCheckboxVertical', component: () => import('@/views/checkbox/vertical/CodeExample.vue') },
    { path: 'buttonStatus', name: 'ComponentCheckboxButtonStatus', component: () => import('@/views/checkbox/buttonStatus/CodeExample.vue') },
    { path: 'buttonDisabled', name: 'ComponentCheckboxButtonDisabled', component: () => import('@/views/checkbox/buttonDisabled/CodeExample.vue') },
    { path: 'buttonIcon', name: 'ComponentCheckboxButtonIcon', component: () => import('@/views/checkbox/buttonIcon/CodeExample.vue') },
    {
      path: 'max',
      name: 'ComponentCheckboxMax',
      component: () => import('@/views/checkbox/max/CodeExample.vue')
    },
    { path: 'options', name: 'ComponentCheckboxOptions', component: () => import('@/views/checkbox/options/CodeExample.vue') },
    { path: 'defaultValue', name: 'ComponentCheckboxDefaultValue', component: () => import('@/views/checkbox/defaultValue/CodeExample.vue') },
    { path: 'template', name: 'ComponentCheckboxTemplate', component: () => import('@/views/checkbox/template/CodeExample.vue') }
  ]
}
