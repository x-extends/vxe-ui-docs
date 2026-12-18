import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const backtopRouteConfig: RouteRecordConfig = {
  path: 'backtop',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentBacktopBase', component: () => import('@/views/backtop/base/CodeExample.vue') },
    { path: 'size', name: 'ComponentBacktopSize', component: () => import('@/views/backtop/size/CodeExample.vue') },
    { path: 'status', name: 'ComponentBacktopStatus', component: () => import('@/views/backtop/status/CodeExample.vue') },
    { path: 'circle', name: 'ComponentBacktopCircle', component: () => import('@/views/backtop/circle/CodeExample.vue') },
    { path: 'icon', name: 'ComponentBacktopIcon', component: () => import('@/views/backtop/icon/CodeExample.vue') },
    { path: 'content', name: 'ComponentBacktopContent', component: () => import('@/views/backtop/content/CodeExample.vue') },
    { path: 'pos', name: 'ComponentBacktopPos', component: () => import('@/views/backtop/pos/CodeExample.vue') },
    { path: 'other', name: 'ComponentBacktopOther', component: () => import('@/views/backtop/other/CodeExample.vue') },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'default', name: 'ComponentBacktopTemplateDefault', component: () => import('@/views/backtop/template/default/CodeExample.vue') },
        { path: 'top', name: 'ComponentBacktopTemplateTop', component: () => import('@/views/backtop/template/top/CodeExample.vue') },
        { path: 'bottom', name: 'ComponentBacktopTemplateBottom', component: () => import('@/views/backtop/template/bottom/CodeExample.vue') }
      ]
    }
  ]
}
