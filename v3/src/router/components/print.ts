import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const printRouteConfig: RouteRecordConfig = {
  path: 'print',
  component: RouteLayout,
  children: [
    {
      path: 'global',
      name: 'ComponentPrintGlobalPrint',
      component: () => import('@/views/print/global/print/CodeExample.vue')
    },
    {
      path: 'base',
      component: RouteLayout,
      children: [
        {
          path: 'html',
          name: 'ComponentPrintBaseHtml',
          component: () => import('@/views/print/base/html/CodeExample.vue')
        },
        {
          path: 'base',
          name: 'ComponentPrintBaseImg',
          component: () => import('@/views/print/base/img/CodeExample.vue')
        },
        {
          path: 'table',
          name: 'ComponentPrintBaseTable',
          component: () => import('@/views/print/base/table/CodeExample.vue')
        }
      ]
    },
    {
      path: 'page',
      component: RouteLayout,
      children: [
        { path: 'basics', name: 'ComponentPrintPageBasics', component: () => import('@/views/print/page/basics/CodeExample.vue') },
        { path: 'style', name: 'ComponentPrintPageStyle', component: () => import('@/views/print/page/style/CodeExample.vue') },
        { path: 'styleUrls', name: 'ComponentPrintPageStyleUrls', component: () => import('@/views/print/page/styleUrls/CodeExample.vue') },
        { path: 'header', name: 'ComponentPrintPageHeader', component: () => import('@/views/print/page/header/CodeExample.vue') },
        { path: 'footer', name: 'ComponentPrintPageFooter', component: () => import('@/views/print/page/footer/CodeExample.vue') },
        { path: 'margin', name: 'ComponentPrintPageMargin', component: () => import('@/views/print/page/margin/CodeExample.vue') },
        {
          path: 'image',
          name: 'ComponentPrintPageImage',
          component: () => import('@/views/print/page/image/CodeExample.vue')
        },
        {
          path: 'table',
          name: 'ComponentPrintPageTable',
          component: () => import('@/views/print/page/table/CodeExample.vue')
        },
        {
          path: 'template',
          name: 'ComponentPrintPageTemplate',
          component: () => import('@/views/print/page/template/CodeExample.vue')
        }
      ]
    }
  ]
}
