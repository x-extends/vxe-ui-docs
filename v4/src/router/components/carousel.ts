import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const carouselRouteConfig: RouteRecordConfig = {
  path: 'carousel',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentCarouselBase',
      component: () => import('@/views/carousel/base/CodeExample.vue')
    },
    {
      path: 'height',
      name: 'ComponentCarouselHeight',
      component: () => import('@/views/carousel/height/CodeExample.vue')
    },
    {
      path: 'autoPlay',
      name: 'ComponentCarouselAutoPlay',
      component: () => import('@/views/carousel/autoPlay/CodeExample.vue')
    },
    {
      path: 'showIndicators',
      name: 'ComponentCarouselShowIndicators',
      component: () => import('@/views/carousel/showIndicators/CodeExample.vue')
    },
    {
      path: 'vertical',
      name: 'ComponentCarouselVertical',
      component: () => import('@/views/carousel/vertical/CodeExample.vue')
    },
    {
      path: 'options',
      name: 'ComponentCarouselOptions',
      component: () => import('@/views/carousel/options/CodeExample.vue')
    },
    { path: 'model', name: 'ComponentCarouselModel', component: () => import('@/views/carousel/model/CodeExample.vue') },
    { path: 'showPreview', name: 'ComponentCarouselShowPreview', component: () => import('@/views/carousel/showPreview/CodeExample.vue') },
    {
      path: 'template',
      name: 'ComponentCarouselTemplate',
      component: () => import('@/views/carousel/template/CodeExample.vue')
    }
  ]
}
