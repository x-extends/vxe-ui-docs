import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const pluginRenderAntdRouteConfig: RouteRecordConfig = {
  path: '/plugin-render-antd',
  component: PageLayout,
  children: [
    {
      path: 'start',
      component: RouteLayout,
      children: [
        {
          path: 'full',
          component: RouteLayout,
          children: [
            { path: 'npmInstall', name: 'PluginRenderAntdStartFullNpmInstall', component: () => import('@/views/plugin-render-antd/start/full/NpmInstall.vue') },
            { path: 'cdnInstall', name: 'PluginRenderAntdStartFullCdnInstall', component: () => import('@/views/plugin-render-antd/start/full/CdnInstall.vue') }
          ]
        },
        {
          path: 'table',
          component: RouteLayout,
          children: [
            { path: 'npmInstall', name: 'PluginRenderAntdStartTableNpmInstall', component: () => import('@/views/plugin-render-antd/start/table/NpmInstall.vue') }
          ]
        },
        {
          path: 'design',
          component: RouteLayout,
          children: [
            { path: 'npmInstall', name: 'PluginRenderAntdStartDesignNpmInstall', component: () => import('@/views/plugin-render-antd/start/design/NpmInstall.vue') }
          ]
        }
      ]
    },
    {
      path: 'form',
      component: RouteLayout,
      children: [
        {
          path: 'itemTemplate',
          component: RouteLayout,
          children: [
            { path: 'a-input', name: 'PluginRenderAntdFormItemTemplateAInput', component: () => import('@/views/plugin-render-antd/form/itemTemplate/a-input/CodeExample.vue') },
            { path: 'a-select', name: 'PluginRenderAntdFormItemTemplateASelect', component: () => import('@/views/plugin-render-antd/form/itemTemplate/a-select/CodeExample.vue') },
            { path: 'a-switch', name: 'PluginRenderAntdFormItemTemplateASwitch', component: () => import('@/views/plugin-render-antd/form/itemTemplate/a-switch/CodeExample.vue') },
            { path: 'readonly', name: 'PluginRenderAntdFormItemTemplateReadonly', component: () => import('@/views/plugin-render-antd/form/itemTemplate/readonly/CodeExample.vue') }
          ]
        },
        {
          path: 'itemRender',
          component: RouteLayout,
          children: [
            { path: 'a-input', name: 'PluginRenderAntdFormItemRenderAInput', component: () => import('@/views/plugin-render-antd/form/itemRender/a-input/CodeExample.vue') },
            { path: 'a-select', name: 'PluginRenderAntdFormItemRenderASelect', component: () => import('@/views/plugin-render-antd/form/itemRender/a-select/CodeExample.vue') },
            { path: 'a-switch', name: 'PluginRenderAntdFormItemRenderASwitch', component: () => import('@/views/plugin-render-antd/form/itemRender/a-switch/CodeExample.vue') },
            { path: 'readonly', name: 'PluginRenderAntdFormItemRenderReadonly', component: () => import('@/views/plugin-render-antd/form/itemRender/readonly/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'table',
      component: RouteLayout,
      children: [
        {
          path: 'filter',
          component: RouteLayout,
          children: [
            { path: 'a-input', name: 'PluginRenderAntdTableFilterAInput', component: () => import('@/views/plugin-render-antd/table/filter/a-input/CodeExample.vue') },
            { path: 'a-select', name: 'PluginRenderAntdTableFilterASelect', component: () => import('@/views/plugin-render-antd/table/filter/a-select/CodeExample.vue') },
            { path: 'a-date-picker', name: 'PluginRenderAntdTableFilterADatePicker', component: () => import('@/views/plugin-render-antd/table/filter/a-date-picker/CodeExample.vue') }
          ]
        },
        {
          path: 'cell',
          component: RouteLayout,
          children: [
            { path: 'a-switch', name: 'PluginRenderAntdTableCellASwitch', component: () => import('@/views/plugin-render-antd/table/cell/a-switch/CodeExample.vue') },
            { path: 'a-rate', name: 'PluginRenderAntdTableCellARate', component: () => import('@/views/plugin-render-antd/table/cell/a-rate/CodeExample.vue') }
          ]
        },
        {
          path: 'edit',
          component: RouteLayout,
          children: [
            { path: 'a-input', name: 'PluginRenderAntdTableEditAInput', component: () => import('@/views/plugin-render-antd/table/edit/a-input/CodeExample.vue') },
            { path: 'a-input-number', name: 'PluginRenderAntdTableEditAInputNumber', component: () => import('@/views/plugin-render-antd/table/edit/a-input-number/CodeExample.vue') },
            { path: 'a-autocomplete', name: 'PluginRenderAntdTableEditAAutocomplete', component: () => import('@/views/plugin-render-antd/table/edit/a-autocomplete/CodeExample.vue') },
            { path: 'a-select', name: 'PluginRenderAntdTableEditASelect', component: () => import('@/views/plugin-render-antd/table/edit/a-select/CodeExample.vue') },
            { path: 'a-cascader', name: 'PluginRenderAntdTableEditACascader', component: () => import('@/views/plugin-render-antd/table/edit/a-cascader/CodeExample.vue') },
            { path: 'a-date-picker', name: 'PluginRenderAntdTableEditADatePicker', component: () => import('@/views/plugin-render-antd/table/edit/a-date-picker/CodeExample.vue') },
            { path: 'a-time-picker', name: 'PluginRenderAntdTableEditATimePicker', component: () => import('@/views/plugin-render-antd/table/edit/a-time-picker/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'grid',
      component: RouteLayout,
      children: [
        {
          path: 'filter',
          component: RouteLayout,
          children: [
            { path: 'a-input', name: 'PluginRenderAntdGridFilterAInput', component: () => import('@/views/plugin-render-antd/grid/filter/a-input/CodeExample.vue') },
            { path: 'a-select', name: 'PluginRenderAntdGridFilterASelect', component: () => import('@/views/plugin-render-antd/grid/filter/a-select/CodeExample.vue') },
            { path: 'a-date-picker', name: 'PluginRenderAntdGridFilterADatePicker', component: () => import('@/views/plugin-render-antd/grid/filter/a-date-picker/CodeExample.vue') }
          ]
        },
        {
          path: 'cell',
          component: RouteLayout,
          children: [
            { path: 'a-switch', name: 'PluginRenderAntdGridCellASwitch', component: () => import('@/views/plugin-render-antd/grid/cell/a-switch/CodeExample.vue') },
            { path: 'a-rate', name: 'PluginRenderAntdGridCellARate', component: () => import('@/views/plugin-render-antd/grid/cell/a-rate/CodeExample.vue') }
          ]
        },
        {
          path: 'edit',
          component: RouteLayout,
          children: [
            { path: 'a-input', name: 'PluginRenderAntdGridEditAInput', component: () => import('@/views/plugin-render-antd/grid/edit/a-input/CodeExample.vue') },
            { path: 'a-input-number', name: 'PluginRenderAntdGridEditAInputNumber', component: () => import('@/views/plugin-render-antd/grid/edit/a-input-number/CodeExample.vue') },
            { path: 'a-autocomplete', name: 'PluginRenderAntdGridEditAAutocomplete', component: () => import('@/views/plugin-render-antd/grid/edit/a-autocomplete/CodeExample.vue') },
            { path: 'a-select', name: 'PluginRenderAntdGridEditASelect', component: () => import('@/views/plugin-render-antd/grid/edit/a-select/CodeExample.vue') },
            { path: 'a-cascader', name: 'PluginRenderAntdGridEditACascader', component: () => import('@/views/plugin-render-antd/grid/edit/a-cascader/CodeExample.vue') },
            { path: 'a-date-picker', name: 'PluginRenderAntdGridEditADatePicker', component: () => import('@/views/plugin-render-antd/grid/edit/a-date-picker/CodeExample.vue') },
            { path: 'a-time-picker', name: 'PluginRenderAntdGridEditATimePicker', component: () => import('@/views/plugin-render-antd/grid/edit/a-time-picker/CodeExample.vue') }
          ]
        }
      ]
    }
    // {
    //   path: 'form-design',
    //   component: RouteLayout,
    //   children: [
    //     {
    //       path: 'renderView',
    //       name: 'PluginRenderAntdFormDesignRenderView',
    //       component: () => import('@/views/plugin-render-antd/form-design/renderView/CodeExample.vue')
    //     }
    //   ]
    // }
  ]
}
