import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const scrollbarRouteConfig: RouteRecordConfig = {
  path: 'scrollbar',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentScrollbarBase', component: () => import('@/views/scrollbar/base/CodeExample.vue') },
    { path: 'loading', name: 'ComponentScrollbarLoading', component: () => import('@/views/scrollbar/loading/CodeExample.vue') },
    { path: 'native', name: 'ComponentScrollbarNative', component: () => import('@/views/scrollbar/native/CodeExample.vue') },
    { path: 'autoHide', name: 'ComponentScrollbarAutoHide', component: () => import('@/views/scrollbar/autoHide/CodeExample.vue') },
    { path: 'padding', name: 'ComponentScrollbarPadding', component: () => import('@/views/scrollbar/padding/CodeExample.vue') },
    { path: 'barWidth', name: 'ComponentScrollbarBarWidth', component: () => import('@/views/scrollbar/barWidth/CodeExample.vue') },
    { path: 'scrollbar', name: 'ComponentScrollbarScrollbar', component: () => import('@/views/scrollbar/scrollbar/CodeExample.vue') },
    { path: 'fluentOverlay', name: 'ComponentScrollbarFluentOverlay', component: () => import('@/views/scrollbar/fluentOverlay/CodeExample.vue') },
    { path: 'position', name: 'ComponentScrollbarPosition', component: () => import('@/views/scrollbar/position/CodeExample.vue') },
    { path: 'scrollTo', name: 'ComponentScrollbarScrollTo', component: () => import('@/views/scrollbar/scrollTo/CodeExample.vue') },
    { path: 'events', name: 'ComponentScrollbarEvents', component: () => import('@/views/scrollbar/events/CodeExample.vue') },
    {
      path: 'loadMore',
      component: RouteLayout,
      children: [
        { path: 'boundaryY', name: 'ComponentScrollbarLoadMoreBoundaryY', component: () => import('@/views/scrollbar/loadMore/boundaryY/CodeExample.vue') }
      ]
    }
  ]
}
