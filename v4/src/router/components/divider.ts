import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const dividerRouteConfig: RouteRecordConfig = {
  path: 'divider',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentDividerBase', component: () => import('@/views/divider/base/CodeExample.vue') },
    { path: 'size', name: 'ComponentDividerSize', component: () => import('@/views/divider/size/CodeExample.vue') },
    { path: 'vertical', name: 'ComponentDividerVertical', component: () => import('@/views/divider/vertical/CodeExample.vue') },
    { path: 'title', name: 'ComponentDividerTitle', component: () => import('@/views/divider/title/CodeExample.vue') },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'title', name: 'ComponentDividerTemplateTitle', component: () => import('@/views/divider/template/title/CodeExample.vue') }
      ]
    }
  ]
}
