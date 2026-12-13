import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const imageRouteConfig: RouteRecordConfig = {
  path: 'image',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentImageBase',
      component: () => import('@/views/image/base/CodeExample.vue')
    },
    {
      path: 'circle',
      name: 'ComponentImageCircle',
      component: () => import('@/views/image/circle/CodeExample.vue')
    },
    {
      path: 'thumbnail',
      name: 'ComponentImageThumbnail',
      component: () => import('@/views/image/thumbnail/CodeExample.vue')
    },
    {
      path: 'multiple',
      name: 'ComponentImageMultiple',
      component: () => import('@/views/image/multiple/CodeExample.vue')
    },
    {
      path: 'lazy',
      name: 'ComponentImageLazy',
      component: () => import('@/views/image/lazy/CodeExample.vue')
    },
    {
      path: 'showPreview',
      name: 'ComponentImageShowPreview',
      component: () => import('@/views/image/showPreview/CodeExample.vue')
    },
    {
      path: 'maskClosable',
      name: 'ComponentImageMaskClosable',
      component: () => import('@/views/image/maskClosable/CodeExample.vue')
    },
    {
      path: 'showPrintButton',
      name: 'ComponentImageShowPrintButton',
      component: () => import('@/views/image/showPrintButton/CodeExample.vue')
    },
    { path: 'toolBtn', name: 'ComponentImageToolBtn', component: () => import('@/views/image/toolBtn/CodeExample.vue') },
    { path: 'toolIcon', name: 'ComponentImageToolIcon', component: () => import('@/views/image/toolIcon/CodeExample.vue') },
    { path: 'events', name: 'ComponentImageEvents', component: () => import('@/views/image/events/CodeExample.vue') }
  ]
}
