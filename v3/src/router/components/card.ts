import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const cardRouteConfig: RouteRecordConfig = {
  path: 'card',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentCardBase',
      component: () => import('@/views/card/base/CodeExample.vue')
    },
    {
      path: 'width',
      name: 'ComponentCardWidth',
      component: () => import('@/views/card/width/CodeExample.vue')
    },
    {
      path: 'height',
      name: 'ComponentCardHeight',
      component: () => import('@/views/card/height/CodeExample.vue')
    },
    {
      path: 'loading',
      name: 'ComponentCardLoading',
      component: () => import('@/views/card/loading/CodeExample.vue')
    },
    {
      path: 'border',
      name: 'ComponentCardBorder',
      component: () => import('@/views/card/border/CodeExample.vue')
    },
    {
      path: 'padding',
      name: 'ComponentCardPadding',
      component: () => import('@/views/card/padding/CodeExample.vue')
    },
    {
      path: 'shadow',
      name: 'ComponentCardShadow',
      component: () => import('@/views/card/shadow/CodeExample.vue')
    },
    {
      path: 'template',
      name: 'ComponentCardTemplate',
      component: () => import('@/views/card/template/CodeExample.vue')
    },
    {
      path: 'refresh',
      name: 'ComponentCardRefresh',
      component: () => import('@/views/card/refresh/CodeExample.vue')
    },
    {
      path: 'scrollbar',
      component: RouteLayout,
      children: [
        {
          path: 'native',
          component: RouteLayout,
          children: [
            { path: 'scrollbar', name: 'ComponentCardScrollbarNativeScrollbar', component: () => import('@/views/card/scrollbar/native/scrollbar/CodeExample.vue') }
          ]
        },
        {
          path: 'useScrollbar',
          component: RouteLayout,
          children: [
            { path: 'scrollbar', name: 'ComponentCardScrollbarUseScrollbarScrollbar', component: () => import('@/views/card/scrollbar/useScrollbar/scrollbar/CodeExample.vue') }
          ]
        }
      ]
    }
  ]
}
