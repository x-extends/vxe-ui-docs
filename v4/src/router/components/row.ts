import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const rowRouteConfig: RouteRecordConfig = {
  path: 'row',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentRowBase',
      component: () => import('@/views/row/base/CodeExample.vue')
    },
    {
      path: 'gutter',
      name: 'ComponentRowGutter',
      component: () => import('@/views/row/gutter/CodeExample.vue')
    },
    {
      path: 'vertical',
      name: 'ComponentRowVertical',
      component: () => import('@/views/row/vertical/CodeExample.vue')
    },
    {
      path: 'wrap',
      name: 'ComponentRowWrap',
      component: () => import('@/views/row/wrap/CodeExample.vue')
    },
    {
      path: 'colWidth',
      name: 'ComponentRowColWidth',
      component: () => import('@/views/row/colWidth/CodeExample.vue')
    },
    {
      path: 'colFill',
      name: 'ComponentRowColFill',
      component: () => import('@/views/row/colFill/CodeExample.vue')
    },
    {
      path: 'colAlign',
      name: 'ComponentRowColAlign',
      component: () => import('@/views/row/colAlign/CodeExample.vue')
    },
    {
      path: 'colEllipsis',
      name: 'ComponentRowColEllipsis',
      component: () => import('@/views/row/colEllipsis/CodeExample.vue')
    },
    { path: 'grid', name: 'ComponentRowColGrid', component: () => import('@/views/row/grid/CodeExample.vue') }
  ]
}
