import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const dividerRouteConfig: RouteRecordConfig = {
  path: 'divider',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentDividerBase', component: () => import('@/views/divider/base/CodeExample.vue') },
    { path: 'vertical', name: 'ComponentDividerVertical', component: () => import('@/views/divider/vertical/CodeExample.vue') },
    { path: 'title', name: 'ComponentDividerTitle', component: () => import('@/views/divider/title/CodeExample.vue') }
  ]
}
