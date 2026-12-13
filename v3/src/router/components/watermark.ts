import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const watermarkRouteConfig: RouteRecordConfig = {
  path: 'watermark',
  component: RouteLayout,
  children: [
    {
      path: 'global',
      name: 'ComponentWatermarkGlobal',
      component: () => import('@/views/watermark/global/watermark/CodeExample.vue')
    },
    {
      path: 'base',
      name: 'ComponentWatermarkBase',
      component: () => import('@/views/watermark/base/CodeExample.vue')
    },
    {
      path: 'color',
      name: 'ComponentWatermarkColor',
      component: () => import('@/views/watermark/color/CodeExample.vue')
    },
    {
      path: 'fontSize',
      name: 'ComponentWatermarkFontSize',
      component: () => import('@/views/watermark/fontSize/CodeExample.vue')
    },
    { path: 'gap', name: 'ComponentWatermarkGap', component: () => import('@/views/watermark/gap/CodeExample.vue') },
    {
      path: 'table',
      name: 'ComponentWatermarkTable',
      component: () => import('@/views/watermark/table/CodeExample.vue')
    },
    {
      path: 'form',
      name: 'ComponentWatermarkForm',
      component: () => import('@/views/watermark/form/CodeExample.vue')
    }
  ]
}
