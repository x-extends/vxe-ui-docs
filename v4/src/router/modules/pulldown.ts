import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const pulldownRouteConfig: RouteRecordConfig = {
  path: 'pulldown',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentPulldownBase', component: () => import('@/views/pulldown/base/CodeExample.vue') },
    { path: 'options', name: 'ComponentPulldownOptions', component: () => import('@/views/pulldown/options/CodeExample.vue') },
    { path: 'size', name: 'ComponentPulldownSize', component: () => import('@/views/pulldown/size/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentPulldownDisabled', component: () => import('@/views/pulldown/disabled/CodeExample.vue') },
    { path: 'placement', name: 'ComponentPulldownPlacement', component: () => import('@/views/pulldown/placement/CodeExample.vue') },
    { path: 'popup-config', name: 'ComponentPulldownPopupConfig', component: () => import('@/views/pulldown/popup-config/CodeExample.vue') },
    { path: 'transfer', name: 'ComponentPulldownTransfer', component: () => import('@/views/pulldown/transfer/CodeExample.vue') },
    {
      path: 'template',
      children: [
        { path: 'header', name: 'ComponentPulldownTemplateHeader', component: () => import('@/views/pulldown/template/header/CodeExample.vue') },
        { path: 'footer', name: 'ComponentPulldownTemplateFooter', component: () => import('@/views/pulldown/template/footer/CodeExample.vue') },
        { path: 'dropdown', name: 'ComponentPulldownTemplateDropdown', component: () => import('@/views/pulldown/template/dropdown/CodeExample.vue') }
      ]
    },
    { path: 'select', name: 'ComponentPulldownSelect', component: () => import('@/views/pulldown/select/CodeExample.vue') },
    { path: 'selectUser', name: 'ComponentPulldownSelectUser', component: () => import('@/views/pulldown/selectUser/CodeExample.vue') },
    { path: 'table', name: 'ComponentPulldownTable', component: () => import('@/views/pulldown/table/CodeExample.vue') },
    { path: 'events', name: 'ComponentPulldownEvents', component: () => import('@/views/pulldown/events/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentPulldownPermissionCode', component: () => import('@/views/pulldown/permissionCode/CodeExample.vue') }
  ]
}
