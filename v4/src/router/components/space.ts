import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const spaceRouteConfig: RouteRecordConfig = {
  path: 'space',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentSpaceSize', component: () => import('@/views/space/size/CodeExample.vue') },
    { path: 'base', name: 'ComponentSpaceBase', component: () => import('@/views/space/base/CodeExample.vue') },
    { path: 'width', name: 'ComponentSpaceWidth', component: () => import('@/views/space/width/CodeExample.vue') },
    { path: 'fill', name: 'ComponentSpaceFill', component: () => import('@/views/space/fill/CodeExample.vue') },
    { path: 'gap', name: 'ComponentSpaceGap', component: () => import('@/views/space/gap/CodeExample.vue') },
    { path: 'vertical', name: 'ComponentSpaceVertical', component: () => import('@/views/space/vertical/CodeExample.vue') },
    { path: 'separator', name: 'ComponentSpaceSeparator', component: () => import('@/views/space/separator/CodeExample.vue') },
    { path: 'wrap', name: 'ComponentSpaceWrap', component: () => import('@/views/space/wrap/CodeExample.vue') },
    { path: 'align', name: 'ComponentSpaceAlign', component: () => import('@/views/space/align/CodeExample.vue') },
    { path: 'itemWidth', name: 'ComponentSpaceItemWidth', component: () => import('@/views/space/itemWidth/CodeExample.vue') }
  ]
}
