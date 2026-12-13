import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const pagerRouteConfig: RouteRecordConfig = {
  path: 'pager',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentPagerSize',
      component: () => import('@/views/pager/size/CodeExample.vue')
    },
    {
      path: 'align',
      name: 'ComponentPagerAlign',
      component: () => import('@/views/pager/align/CodeExample.vue')
    },
    {
      path: 'pageSize',
      name: 'ComponentPagerPageSize',
      component: () => import('@/views/pager/pageSize/CodeExample.vue')
    },
    {
      path: 'layout',
      name: 'ComponentPagerLayout',
      component: () => import('@/views/pager/layout/CodeExample.vue')
    },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        {
          path: 'left',
          name: 'ComponentPagerTemplateLeft',
          component: () => import('@/views/pager/template/left/CodeExample.vue')
        },
        {
          path: 'right',
          name: 'ComponentPagerTemplateRight',
          component: () => import('@/views/pager/template/right/CodeExample.vue')
        },
        {
          path: 'func',
          name: 'ComponentPagerTemplateFunc',
          component: () => import('@/views/pager/template/func/CodeExample.vue')
        }
      ]
    }
  ]
}
