import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const layoutRouteConfig: RouteRecordConfig = {
  path: 'layout',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentLayoutBase', component: () => import('@/views/layout/base/CodeExample.vue') },
    { path: 'fixed', name: 'ComponentLayoutFixed', component: () => import('@/views/layout/fixed/CodeExample.vue') },
    { path: 'aside', name: 'ComponentLayoutAside', component: () => import('@/views/layout/aside/CodeExample.vue') },
    { path: 'header', name: 'ComponentLayoutHeader', component: () => import('@/views/layout/header/CodeExample.vue') },
    { path: 'body', name: 'ComponentLayoutBody', component: () => import('@/views/layout/body/CodeExample.vue') },
    { path: 'footer', name: 'ComponentLayoutFooter', component: () => import('@/views/layout/footer/CodeExample.vue') },
    { path: 'other', name: 'ComponentLayoutOther', component: () => import('@/views/layout/other/CodeExample.vue') }
  ]
}
