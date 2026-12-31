import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const noticeBarRouteConfig: RouteRecordConfig = {
  path: 'notice-bar',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentNoticeBarSize', component: () => import('@/views/notice-bar/size/CodeExample.vue') },
    { path: 'horizontal', name: 'ComponentNoticeBarHorizontal', component: () => import('@/views/notice-bar/horizontal/CodeExample.vue') },
    { path: 'vertical', name: 'ComponentNoticeBarVertical', component: () => import('@/views/notice-bar/vertical/CodeExample.vue') },
    { path: 'direction', name: 'ComponentNoticeBarDirection', component: () => import('@/views/notice-bar/direction/CodeExample.vue') },
    { path: 'speed', name: 'ComponentNoticeBarSpeed', component: () => import('@/views/notice-bar/speed/CodeExample.vue') },
    { path: 'duration', name: 'ComponentNoticeBarDuration', component: () => import('@/views/notice-bar/duration/CodeExample.vue') },
    { path: 'loop', name: 'ComponentNoticeBarLoop', component: () => import('@/views/notice-bar/loop/CodeExample.vue') },
    { path: 'status', name: 'ComponentNoticeBarStatus', component: () => import('@/views/notice-bar/status/CodeExample.vue') },
    { path: 'close', name: 'ComponentNoticeBarClose', component: () => import('@/views/notice-bar/close/CodeExample.vue') },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'default', name: 'ComponentNoticeBarTemplateDefault', component: () => import('@/views/notice-bar/template/default/CodeExample.vue') },
        { path: 'prefix', name: 'ComponentNoticeBarTemplatePrefix', component: () => import('@/views/notice-bar/template/prefix/CodeExample.vue') },
        { path: 'suffix', name: 'ComponentNoticeBarTemplateSuffix', component: () => import('@/views/notice-bar/template/suffix/CodeExample.vue') }
      ]
    },
    { path: 'permissionCode', name: 'ComponentNoticeBarPermissionCode', component: () => import('@/views/notice-bar/permissionCode/CodeExample.vue') }
  ]
}
