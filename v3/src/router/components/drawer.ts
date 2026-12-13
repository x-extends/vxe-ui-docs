import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const drawerRouteConfig: RouteRecordConfig = {
  path: 'drawer',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentDrawerSize',
      component: () => import('@/views/drawer/size/CodeExample.vue')
    },
    {
      path: 'base',
      name: 'ComponentDrawerBase',
      component: () => import('@/views/drawer/base/CodeExample.vue')
    },
    { path: 'html', name: 'ComponentDrawerHtml', component: () => import('@/views/drawer/html/CodeExample.vue') },
    {
      path: 'wh',
      name: 'ComponentDrawerWH',
      component: () => import('@/views/drawer/wh/CodeExample.vue')
    },
    {
      path: 'maskClosable',
      name: 'ComponentDrawerMaskClosable',
      component: () => import('@/views/drawer/maskClosable/CodeExample.vue')
    },
    { path: 'border', name: 'ComponentDrawerBorder', component: () => import('@/views/drawer/border/CodeExample.vue') },
    { path: 'titleBg', name: 'ComponentDrawerTitleBg', component: () => import('@/views/drawer/titleBg/CodeExample.vue') },
    {
      path: 'padding',
      name: 'ComponentDrawerPadding',
      component: () => import('@/views/drawer/padding/CodeExample.vue')
    },
    {
      path: 'loading',
      name: 'ComponentDrawerLoading',
      component: () => import('@/views/drawer/loading/CodeExample.vue')
    },
    { path: 'preload', name: 'ComponentDrawerDreload', component: () => import('@/views/drawer/preload/CodeExample.vue') },
    {
      path: 'button',
      name: 'ComponentDrawerButton',
      component: () => import('@/views/drawer/button/CodeExample.vue')
    },
    {
      path: 'confirmClosable',
      name: 'ComponentDrawerConfirmClosable',
      component: () => import('@/views/drawer/confirmClosable/CodeExample.vue')
    },
    {
      path: 'cancelClosable',
      name: 'ComponentDrawerCancelClosable',
      component: () => import('@/views/drawer/cancelClosable/CodeExample.vue')
    },
    {
      path: 'multiple',
      name: 'ComponentDrawerMultiple',
      component: () => import('@/views/drawer/multiple/CodeExample.vue')
    },
    {
      path: 'resize',
      name: 'ComponentDrawerEscResize',
      component: () => import('@/views/drawer/resize/CodeExample.vue')
    },
    {
      path: 'escClosable',
      name: 'ComponentDrawerEscClosable',
      component: () => import('@/views/drawer/escClosable/CodeExample.vue')
    },
    {
      path: 'beforeHide',
      name: 'ComponentDrawerBeforeHide',
      component: () => import('@/views/drawer/beforeHide/CodeExample.vue')
    },
    { path: 'within', name: 'ComponentDrawerWithin', component: () => import('@/views/drawer/within/CodeExample.vue') },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        {
          path: 'layout',
          name: 'ComponentDrawerTemplateLayout',
          component: () => import('@/views/drawer/template/layout/CodeExample.vue')
        },
        {
          path: 'footer',
          name: 'ComponentDrawerTemplateFooter',
          component: () => import('@/views/drawer/template/footer/CodeExample.vue')
        }
      ]
    },
    {
      path: 'iframe',
      name: 'ComponentDrawerIframe',
      component: () => import('@/views/drawer/iframe/CodeExample.vue')
    },
    {
      path: 'useScrollbar',
      component: RouteLayout,
      children: [
        { path: 'scrollbar', name: 'ComponentDrawerUseScrollbarScrollbar', component: () => import('@/views/drawer/useScrollbar/scrollbar/CodeExample.vue') }
      ]
    }
  ]
}
