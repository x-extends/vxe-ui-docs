import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

import { pluginRenderChartRouteConfig } from './modules/plugin-render-chart'
import { pluginMenuRouteConfig } from './modules/plugin-menu'
import { pluginShortcutKeyRouteConfig } from './modules/plugin-shortcut-key'
import { pluginExportXlsxRouteConfig } from './modules/plugin-export-xlsx'
import { pluginExportPdfRouteConfig } from './modules/plugin-export-pdf'
import { pluginRenderElementRouteConfig } from './modules/plugin-render-element'
import { pluginRenderAntdRouteConfig } from './modules/plugin-render-antd'
import { pluginRenderIViewRouteConfig } from './modules/plugin-render-iview'
import { pluginRenderNaiveRouteConfig } from './modules/plugin-render-naive'
import { pluginRenderArcoRouteConfig } from './modules/plugin-render-arco'
import { pluginRenderTDesignRouteConfig } from './modules/plugin-render-tdesign'
import { pluginRenderWangEditorRouteConfig } from './modules/plugin-render-wangeditor'
import { pluginRenderEchartsRouteConfig } from './modules/plugin-render-echarts'
import { pluginValidatorRouteConfig } from './modules/plugin-validator'

import PageLayout from '@/components/PageLayout.vue'
import RouteLayout from '@/components/RouteLayout.vue'

import EnterprisePreview from '@/views/start/EnterprisePreview.vue'
import FreeDonation from '@/views/start/FreeDonation.vue'
import JoinSponsor from '@/views/start/JoinSponsor.vue'

const routes: Array<RouteRecordRaw> = [
  { path: '/:pathMatch(.*)*', redirect: { name: 'PluginRenderChartGridBar' } },
  { path: '/', redirect: { name: 'PluginRenderChartGridBar' } },
  {
    path: '/enterprise',
    component: PageLayout,
    children: [
      { path: 'preview/:previewCode', name: 'EnterprisePreview', component: EnterprisePreview }
    ]
  },
  {
    path: '/start',
    component: PageLayout,
    children: [
      { path: 'freeDonation', name: 'FreeDonation', component: FreeDonation },
      { path: 'joinSponsor', name: 'JoinSponsor', component: JoinSponsor }
    ]
  },
  {
    path: '/other-iconfont',
    component: PageLayout,
    children: [
      {
        path: 'font-class',
        component: RouteLayout,
        children: [
          {
            path: 'button',
            component: RouteLayout,
            children: [
              { path: 'icon', name: 'OtherIconfontFontClassButtonIcon', component: () => import('@/views/other-iconfont/font-class/button/icon/CodeExample.vue') }
            ]
          },
          {
            path: 'icon-picker',
            component: RouteLayout,
            children: [
              { path: 'icons', name: 'OtherIconfontFontClassIconPickerIcons', component: () => import('@/views/other-iconfont/font-class/icon-picker/icons/CodeExample.vue') }
            ]
          },
          {
            path: 'toolbar',
            component: RouteLayout,
            children: [
              { path: 'icons', name: 'OtherIconfontFontClassToolbarIcon', component: () => import('@/views/other-iconfont/font-class/toolbar/icon/CodeExample.vue') }
            ]
          }
        ]
      },
      {
        path: 'symbol',
        component: RouteLayout,
        children: [
          {
            path: 'button',
            component: RouteLayout,
            children: [
              { path: 'icon', name: 'OtherIconfontSymbolButtonIcon', component: () => import('@/views/other-iconfont/symbol/button/icon/CodeExample.vue') }
            ]
          },
          {
            path: 'icon-picker',
            component: RouteLayout,
            children: [
              { path: 'icons', name: 'OtherIconfontSymbolIconPickerIcons', component: () => import('@/views/other-iconfont/symbol/icon-picker/icons/CodeExample.vue') }
            ]
          }
        ]
      }
    ]
  },
  pluginRenderChartRouteConfig,
  pluginMenuRouteConfig,
  pluginShortcutKeyRouteConfig,
  pluginExportXlsxRouteConfig,
  pluginExportPdfRouteConfig,
  pluginRenderElementRouteConfig,
  pluginRenderAntdRouteConfig,
  pluginRenderIViewRouteConfig,
  pluginRenderNaiveRouteConfig,
  pluginRenderArcoRouteConfig,
  pluginRenderTDesignRouteConfig,
  pluginRenderWangEditorRouteConfig,
  pluginRenderEchartsRouteConfig,
  pluginValidatorRouteConfig,
  {
    path: '/',
    component: PageLayout,
    children: [
      { path: ':name/api', name: 'DocsApi', component: () => import('@/views/api/DocsApi.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes
})

export default router
