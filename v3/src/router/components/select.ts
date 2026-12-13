import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const selectRouteConfig: RouteRecordConfig = {
  path: 'select',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      component: RouteLayout,
      children: [
        {
          path: 'size',
          name: 'ComponentSelectBaseSize',
          component: () => import('@/views/select/base/size/CodeExample.vue')
        },
        {
          path: 'clearable',
          name: 'ComponentSelectBaseClearable',
          component: () => import('@/views/select/base/clearable/CodeExample.vue')
        },
        {
          path: 'disabled',
          name: 'ComponentSelectBaseDisabled',
          component: () => import('@/views/select/base/disabled/CodeExample.vue')
        },
        {
          path: 'icon',
          name: 'ComponentSelectBaseIcon',
          component: () => import('@/views/select/base/icon/CodeExample.vue')
        },
        { path: 'radio', name: 'ComponentSelectBaseRadio', component: () => import('@/views/select/base/radio/CodeExample.vue') },
        {
          path: 'loading',
          name: 'ComponentSelectBaseLoading',
          component: () => import('@/views/select/base/loading/CodeExample.vue')
        },
        {
          path: 'filterable',
          name: 'ComponentSelectBaseFilterable',
          component: () => import('@/views/select/base/filterable/CodeExample.vue')
        },
        {
          path: 'remote',
          name: 'ComponentSelectBaseRemote',
          component: () => import('@/views/select/base/remote/CodeExample.vue')
        },
        {
          path: 'group',
          name: 'ComponentSelectBaseGroup',
          component: () => import('@/views/select/base/group/CodeExample.vue')
        },
        { path: 'emptyValue', name: 'ComponentSelectBaseEmptyValue', component: () => import('@/views/select/base/emptyValue/CodeExample.vue') },
        {
          path: 'defaultValue',
          name: 'ComponentSelectBaseDefaultValue',
          component: () => import('@/views/select/base/defaultValue/CodeExample.vue')
        },
        {
          path: 'multiple',
          name: 'ComponentSelectBaseMultiple',
          component: () => import('@/views/select/base/multiple/CodeExample.vue')
        },
        { path: 'checkbox', name: 'ComponentSelectBaseCheckbox', component: () => import('@/views/select/base/checkbox/CodeExample.vue') },
        {
          path: 'max',
          name: 'ComponentSelectBaseMax',
          component: () => import('@/views/select/base/max/CodeExample.vue')
        },
        {
          path: 'popupWH',
          name: 'ComponentSelectBasePopupWH',
          component: () => import('@/views/select/base/popupWH/CodeExample.vue')
        },
        {
          path: 'allowCreate',
          name: 'ComponentSelectBaseAllowCreate',
          component: () => import('@/views/select/base/allowCreate/CodeExample.vue')
        },
        {
          path: 'operBtn',
          name: 'ComponentSelectBaseOperBtn',
          component: () => import('@/views/select/base/operBtn/CodeExample.vue')
        },
        { path: 'trigger', name: 'ComponentSelectBaseTrigger', component: () => import('@/views/select/base/trigger/CodeExample.vue') },
        {
          path: 'template',
          name: 'ComponentSelectBaseTemplate',
          component: () => import('@/views/select/base/template/CodeExample.vue')
        },
        {
          path: 'scroll',
          name: 'ComponentSelectBaseScroll',
          component: () => import('@/views/select/base/scroll/CodeExample.vue')
        }
      ]
    },
    {
      path: 'config',
      component: RouteLayout,
      children: [
        {
          path: 'clearable',
          name: 'ComponentSelectConfigClearable',
          component: () => import('@/views/select/config/clearable/CodeExample.vue')
        },
        {
          path: 'disabled',
          name: 'ComponentSelectConfigDisabled',
          component: () => import('@/views/select/config/disabled/CodeExample.vue')
        },
        { path: 'width', name: 'ComponentSelectConfigWidth', component: () => import('@/views/select/config/width/CodeExample.vue') },
        { path: 'radio', name: 'ComponentSelectConfigRadio', component: () => import('@/views/select/config/radio/CodeExample.vue') },
        {
          path: 'loading',
          name: 'ComponentSelectConfigLoading',
          component: () => import('@/views/select/config/loading/CodeExample.vue')
        },
        { path: 'badge', name: 'ComponentSelectConfigBadge', component: () => import('@/views/select/config/badge/CodeExample.vue') },
        {
          path: 'filterable',
          name: 'ComponentSelectConfigFilterable',
          component: () => import('@/views/select/config/filterable/CodeExample.vue')
        },
        {
          path: 'remote',
          name: 'ComponentSelectConfigRemote',
          component: () => import('@/views/select/config/remote/CodeExample.vue')
        },
        {
          path: 'group',
          name: 'ComponentSelectConfigGroup',
          component: () => import('@/views/select/config/group/CodeExample.vue')
        },
        { path: 'emptyValue', name: 'ComponentSelectConfigEmptyValue', component: () => import('@/views/select/config/emptyValue/CodeExample.vue') },
        {
          path: 'defaultValue',
          name: 'ComponentSelectConfigDefaultValue',
          component: () => import('@/views/select/config/defaultValue/CodeExample.vue')
        },
        {
          path: 'multiple',
          name: 'ComponentSelectConfigMultiple',
          component: () => import('@/views/select/config/multiple/CodeExample.vue')
        },
        { path: 'checkbox', name: 'ComponentSelectConfigCheckbox', component: () => import('@/views/select/config/checkbox/CodeExample.vue') },
        {
          path: 'max',
          name: 'ComponentSelectConfigMax',
          component: () => import('@/views/select/config/max/CodeExample.vue')
        },
        {
          path: 'popupWH',
          name: 'ComponentSelectConfigPopupWH',
          component: () => import('@/views/select/config/popupWH/CodeExample.vue')
        },
        {
          path: 'allowCreate',
          name: 'ComponentSelectConfigAllowCreate',
          component: () => import('@/views/select/config/allowCreate/CodeExample.vue')
        },
        {
          path: 'operBtn',
          name: 'ComponentSelectConfigOperBtn',
          component: () => import('@/views/select/config/operBtn/CodeExample.vue')
        },
        { path: 'trigger', name: 'ComponentSelectConfigTrigger', component: () => import('@/views/select/config/trigger/CodeExample.vue') },
        {
          path: 'template',
          name: 'ComponentSelectConfigTemplate',
          component: () => import('@/views/select/config/template/CodeExample.vue')
        },
        {
          path: 'scroll',
          name: 'ComponentSelectConfigScroll',
          component: () => import('@/views/select/config/scroll/CodeExample.vue')
        },
        { path: 'userSelect', name: 'ComponentSelectConfigUserSelect', component: () => import('@/views/select/config/userSelect/CodeExample.vue') }
      ]
    },
    {
      path: 'scrollbar',
      component: RouteLayout,
      children: [
        {
          path: 'native',
          component: RouteLayout,
          children: [
            { path: 'scrollbar', name: 'ComponentSelectScrollbarNativeScrollbar', component: () => import('@/views/select/scrollbar/native/scrollbar/CodeExample.vue') }
          ]
        },
        {
          path: 'useScrollbar',
          component: RouteLayout,
          children: [
            { path: 'scrollbar', name: 'ComponentSelectScrollbarUseScrollbarScrollbar', component: () => import('@/views/select/scrollbar/useScrollbar/scrollbar/CodeExample.vue') }
          ]
        }
      ]
    }
  ]
}
