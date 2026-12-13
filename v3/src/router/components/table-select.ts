import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const tableSelectRouteConfig: RouteRecordConfig = {
  path: 'table-select',
  component: RouteLayout,
  children: [
    {
      path: 'basics',
      component: RouteLayout,
      children: [
        {
          path: 'size',
          name: 'ComponentTableSelectBaseSize',
          component: () => import('@/views/table-select/base/size/CodeExample.vue')
        },
        {
          path: 'columns',
          name: 'ComponentTableSelectBaseColumns',
          component: () => import('@/views/table-select/base/columns/CodeExample.vue')
        },
        {
          path: 'loading',
          name: 'ComponentTableSelectBaseLoading',
          component: () => import('@/views/table-select/base/loading/CodeExample.vue')
        },
        {
          path: 'border',
          name: 'ComponentTableSelectBaseBorder',
          component: () => import('@/views/table-select/base/border/CodeExample.vue')
        },
        {
          path: 'clearable',
          name: 'ComponentTableSelectBaseClearable',
          component: () => import('@/views/table-select/base/clearable/CodeExample.vue')
        },
        {
          path: 'optionProps',
          name: 'ComponentTableSelectBaseOptionProps',
          component: () => import('@/views/table-select/base/optionProps/CodeExample.vue')
        },
        {
          path: 'radioTrigger',
          name: 'ComponentTableSelectBaseRadioTrigger',
          component: () => import('@/views/table-select/base/radioTrigger/CodeExample.vue')
        },
        {
          path: 'popupWH',
          name: 'ComponentTableSelectBasePopupWH',
          component: () => import('@/views/table-select/base/popupWH/CodeExample.vue')
        },
        {
          path: 'footer',
          name: 'ComponentTableSelectBaseFooter',
          component: () => import('@/views/table-select/base/footer/CodeExample.vue')
        }
      ]
    },
    {
      path: 'radio',
      component: RouteLayout,
      children: [
        { path: 'base', name: 'ComponentTableSelectRadioBase', component: () => import('@/views/table-select/radio/base/CodeExample.vue') },
        { path: 'clearable', name: 'ComponentTableSelectRadioClearable', component: () => import('@/views/table-select/radio/clearable/CodeExample.vue') },
        { path: 'trigger', name: 'ComponentTableSelectRadioTrigger', component: () => import('@/views/table-select/radio/trigger/CodeExample.vue') }
      ]
    },
    {
      path: 'checkbox',
      component: RouteLayout,
      children: [
        {
          path: 'base',
          name: 'ComponentTableSelectCheckboxBase',
          component: () => import('@/views/table-select/checkbox/base/CodeExample.vue')
        },
        {
          path: 'clearable',
          name: 'ComponentTableSelectCheckboxClearable',
          component: () => import('@/views/table-select/checkbox/clearable/CodeExample.vue')
        },
        {
          path: 'trigger',
          name: 'ComponentTableSelectCheckboxTrigger',
          component: () => import('@/views/table-select/checkbox/trigger/CodeExample.vue')
        }
      ]
    },
    {
      path: 'search',
      component: RouteLayout,
      children: [
        { path: 'filterable', name: 'ComponentTableSelectSearchFilterable', component: () => import('@/views/table-select/search/filterable/CodeExample.vue') },
        { path: 'filterMethod', name: 'ComponentTableSelectSearchFilterMethod', component: () => import('@/views/table-select/search/filterMethod/CodeExample.vue') },
        { path: 'showResultCount', name: 'ComponentTableSelectSearchShowResultCount', component: () => import('@/views/table-select/search/showResultCount/CodeExample.vue') }
      ]
    },
    {
      path: 'remote',
      component: RouteLayout,
      children: [
        { path: 'autoLoad', name: 'ComponentTableSelectRemoteAutoLoad', component: () => import('@/views/table-select/remote/autoLoad/CodeExample.vue') }
      ]
    },
    {
      path: 'form',
      component: RouteLayout,
      children: [
        {
          path: 'search',
          name: 'ComponentTableSelectFormSearch',
          component: () => import('@/views/table-select/form/search/CodeExample.vue')
        },
        {
          path: 'collapse',
          name: 'ComponentTableSelectFormCollapse',
          component: () => import('@/views/table-select/form/collapse/CodeExample.vue')
        }
      ]
    },
    {
      path: 'pager',
      component: RouteLayout,
      children: [
        { path: 'page', name: 'ComponentTableSelectPagerPage', component: () => import('@/views/table-select/pager/page/CodeExample.vue') },
        { path: 'checkbox', name: 'ComponentTableSelectPagerCheckbox', component: () => import('@/views/table-select/pager/checkbox/CodeExample.vue') }
      ]
    },
    {
      path: 'proxy',
      component: RouteLayout,
      children: [
        { path: 'query', name: 'ComponentTableSelectProxyQuery', component: () => import('@/views/table-select/proxy/query/CodeExample.vue') },
        { path: 'pager', name: 'ComponentTableSelectProxyPager', component: () => import('@/views/table-select/proxy/pager/CodeExample.vue') },
        { path: 'form', name: 'ComponentTableSelectProxyForm', component: () => import('@/views/table-select/proxy/form/CodeExample.vue') }
      ]
    },
    {
      path: 'scroll',
      component: RouteLayout,
      children: [
        {
          path: 'vertical',
          name: 'ComponentTableSelectScrollVertical',
          component: () => import('@/views/table-select/scroll/vertical/CodeExample.vue')
        },
        {
          path: 'horizontal',
          name: 'ComponentTableSelectScrollHorizontal',
          component: () => import('@/views/table-select/scroll/horizontal/CodeExample.vue')
        },
        {
          path: 'hv',
          name: 'ComponentTableSelectScrollHV',
          component: () => import('@/views/table-select/scroll/hv/CodeExample.vue')
        },
        {
          path: 'group',
          name: 'ComponentTableSelectScrollGroup',
          component: () => import('@/views/table-select/scroll/group/CodeExample.vue')
        }
      ]
    }
  ]
}
