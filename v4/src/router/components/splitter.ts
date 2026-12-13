import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const splitterRouteConfig: RouteRecordConfig = {
  path: 'splitter',
  component: RouteLayout,
  children: [
    {
      path: 'basics',
      component: RouteLayout,
      children: [
        {
          path: 'base',
          name: 'ComponentSplitterBasicsBase',
          component: () => import('@/views/splitter/basics/base/CodeExample.vue')
        },
        {
          path: 'height',
          name: 'ComponentSplitterBasicsHeight',
          component: () => import('@/views/splitter/basics/height/CodeExample.vue')
        },
        {
          path: 'border',
          name: 'ComponentSplitterBasicsBorder',
          component: () => import('@/views/splitter/basics/border/CodeExample.vue')
        },
        {
          path: 'padding',
          name: 'ComponentSplitterBasicsPadding',
          component: () => import('@/views/splitter/basics/padding/CodeExample.vue')
        },
        {
          path: 'vertical',
          name: 'ComponentSplitterBasicsVertical',
          component: () => import('@/views/splitter/basics/vertical/CodeExample.vue')
        },
        {
          path: 'resize',
          name: 'ComponentSplitterBasicsResize',
          component: () => import('@/views/splitter/basics/resize/CodeExample.vue')
        },
        {
          path: 'action',
          name: 'ComponentSplitterBasicsAction',
          component: () => import('@/views/splitter/basics/action/CodeExample.vue')
        },
        {
          path: 'actionConfig',
          name: 'ComponentSplitterBasicsActionConfig',
          component: () => import('@/views/splitter/basics/actionConfig/CodeExample.vue')
        },
        { path: 'style', name: 'ComponentSplitterBasicsStyle', component: () => import('@/views/splitter/basics/style/CodeExample.vue') },
        {
          path: 'layout',
          name: 'ComponentSplitterBasicsLayout',
          component: () => import('@/views/splitter/basics/layout/CodeExample.vue')
        }
      ]
    },
    {
      path: 'config',
      component: RouteLayout,
      children: [
        {
          path: 'base',
          name: 'ComponentSplitterConfigBase',
          component: () => import('@/views/splitter/config/base/CodeExample.vue')
        },
        {
          path: 'height',
          name: 'ComponentSplitterConfigHeight',
          component: () => import('@/views/splitter/config/height/CodeExample.vue')
        },
        {
          path: 'border',
          name: 'ComponentSplitterConfigBorder',
          component: () => import('@/views/splitter/config/border/CodeExample.vue')
        },
        {
          path: 'padding',
          name: 'ComponentSplitterConfigPadding',
          component: () => import('@/views/splitter/config/padding/CodeExample.vue')
        },
        {
          path: 'vertical',
          name: 'ComponentSplitterConfigVertical',
          component: () => import('@/views/splitter/config/vertical/CodeExample.vue')
        },
        {
          path: 'resize',
          name: 'ComponentSplitterConfigResize',
          component: () => import('@/views/splitter/config/resize/CodeExample.vue')
        },
        {
          path: 'action',
          name: 'ComponentSplitterConfigAction',
          component: () => import('@/views/splitter/config/action/CodeExample.vue')
        },
        {
          path: 'actionConfig',
          name: 'ComponentSplitterConfigActionConfig',
          component: () => import('@/views/splitter/config/actionConfig/CodeExample.vue')
        },
        { path: 'style', name: 'ComponentSplitterConfigStyle', component: () => import('@/views/splitter/config/style/CodeExample.vue') },
        {
          path: 'layout',
          name: 'ComponentSplitterConfigLayout',
          component: () => import('@/views/splitter/config/layout/CodeExample.vue')
        }
      ]
    }
  ]
}
