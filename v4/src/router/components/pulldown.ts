import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const pulldownRouteConfig: RouteRecordConfig = {
  path: 'pulldown',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentPulldownBase',
      component: () => import('@/views/pulldown/base/CodeExample.vue')
    },
    {
      path: 'options',
      name: 'ComponentPulldownOptions',
      component: () => import('@/views/pulldown/options/CodeExample.vue')
    },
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
    { path: 'table', name: 'ComponentPulldownTable', component: () => import('@/views/pulldown/table/CodeExample.vue') }
  ]
}
