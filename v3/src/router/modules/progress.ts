import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const progressRouteConfig: RouteRecordConfig = {
  path: 'progress',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentProgressBase', component: () => import('@/views/progress/base/CodeExample.vue') },
    { path: 'type', name: 'ComponentProgressType', component: () => import('@/views/progress/type/CodeExample.vue') },
    { path: 'size', name: 'ComponentProgressSize', component: () => import('@/views/progress/size/CodeExample.vue') },
    { path: 'status', name: 'ComponentProgressStatus', component: () => import('@/views/progress/status/CodeExample.vue') },
    { path: 'text', name: 'ComponentProgressText', component: () => import('@/views/progress/text/CodeExample.vue') },
    { path: 'style', name: 'ComponentProgressStyle', component: () => import('@/views/progress/style/CodeExample.vue') },
    { path: 'striped', name: 'ComponentProgressStriped', component: () => import('@/views/progress/striped/CodeExample.vue') },
    { path: 'vertical', name: 'ComponentProgressVertical', component: () => import('@/views/progress/vertical/CodeExample.vue') },
    { path: 'indeterminate', name: 'ComponentProgressIndeterminate', component: () => import('@/views/progress/indeterminate/CodeExample.vue') },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'default', name: 'ComponentProgressTemplateDefault', component: () => import('@/views/progress/template/default/CodeExample.vue') }
      ]
    }
  ]
}
