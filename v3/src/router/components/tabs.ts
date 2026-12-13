import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const tabsRouteConfig: RouteRecordConfig = {
  path: 'tabs',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentTabsBase',
      component: () => import('@/views/tabs/base/CodeExample.vue')
    },
    {
      path: 'borderCard',
      name: 'ComponentTabsBorderCard',
      component: () => import('@/views/tabs/borderCard/CodeExample.vue')
    },
    {
      path: 'card',
      name: 'ComponentTabsCard',
      component: () => import('@/views/tabs/card/CodeExample.vue')
    },
    {
      path: 'height',
      name: 'ComponentTabsHeight',
      component: () => import('@/views/tabs/height/CodeExample.vue')
    },
    {
      path: 'roundCard',
      name: 'ComponentTabsRoundCard',
      component: () => import('@/views/tabs/roundCard/CodeExample.vue')
    },
    {
      path: 'options',
      name: 'ComponentTabsOptions',
      component: () => import('@/views/tabs/options/CodeExample.vue')
    },
    {
      path: 'icon',
      name: 'ComponentTabsIcon',
      component: () => import('@/views/tabs/icon/CodeExample.vue')
    },
    {
      path: 'trigger',
      name: 'ComponentTabsRoundTrigger',
      component: () => import('@/views/tabs/trigger/CodeExample.vue')
    },
    {
      path: 'position',
      name: 'ComponentTabsRoundPosition',
      component: () => import('@/views/tabs/position/CodeExample.vue')
    },
    {
      path: 'showContent',
      name: 'ComponentTabsRoundShowContent',
      component: () => import('@/views/tabs/showContent/CodeExample.vue')
    },
    {
      path: 'preload',
      name: 'ComponentTabsRoundPreload',
      component: () => import('@/views/tabs/preload/CodeExample.vue')
    },
    {
      path: 'over',
      name: 'ComponentTabsOver',
      component: () => import('@/views/tabs/over/CodeExample.vue')
    },
    {
      path: 'beforeChangeMethod',
      name: 'ComponentTabsBeforeChangeMethod',
      component: () => import('@/views/tabs/beforeChangeMethod/CodeExample.vue')
    },
    {
      path: 'closeConfig',
      name: 'ComponentTabsCloseConfig',
      component: () => import('@/views/tabs/closeConfig/CodeExample.vue')
    },
    {
      path: 'beforeClose',
      name: 'ComponentTabsBeforeClose',
      component: () => import('@/views/tabs/beforeClose/CodeExample.vue')
    },
    {
      path: 'refreshConfig',
      name: 'ComponentTabsRefreshConfig',
      component: () => import('@/views/tabs/refreshConfig/CodeExample.vue')
    },
    {
      path: 'scrollbar',
      component: RouteLayout,
      children: [
        {
          path: 'native',
          component: RouteLayout,
          children: [
            { path: 'scrollbar', name: 'ComponentTabsScrollbarNativeScrollbar', component: () => import('@/views/tabs/scrollbar/native/scrollbar/CodeExample.vue') }
          ]
        },
        {
          path: 'useScrollbar',
          component: RouteLayout,
          children: [
            { path: 'scrollbar', name: 'ComponentTabsScrollbarUseScrollbarScrollbar', component: () => import('@/views/tabs/scrollbar/useScrollbar/scrollbar/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        {
          path: 'title',
          name: 'ComponentTabsTemplateTitle',
          component: () => import('@/views/tabs/template/title/CodeExample.vue')
        },
        {
          path: 'titlePrefix',
          name: 'ComponentTabsTemplateTitlePrefix',
          component: () => import('@/views/tabs/template/titlePrefix/CodeExample.vue')
        },
        {
          path: 'titleSuffix',
          name: 'ComponentTabsTemplateTitleSuffix',
          component: () => import('@/views/tabs/template/titleSuffix/CodeExample.vue')
        },
        {
          path: 'prefix',
          name: 'ComponentTabsTemplatePrefix',
          component: () => import('@/views/tabs/template/prefix/CodeExample.vue')
        },
        {
          path: 'suffix',
          name: 'ComponentTabsTemplateSuffix',
          component: () => import('@/views/tabs/template/suffix/CodeExample.vue')
        },
        {
          path: 'header',
          name: 'ComponentTabsTemplateHeader',
          component: () => import('@/views/tabs/template/header/CodeExample.vue')
        },
        {
          path: 'footer',
          name: 'ComponentTabsTemplateFooter',
          component: () => import('@/views/tabs/template/footer/CodeExample.vue')
        }
      ]
    },
    {
      path: 'permissionCode',
      name: 'ComponentTabsPermissionCode',
      component: () => import('@/views/tabs/permissionCode/CodeExample.vue')
    }
  ]
}
