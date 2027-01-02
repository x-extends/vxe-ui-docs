import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const pluginRenderElementRouteConfig: RouteRecordConfig = {
  path: '/plugin-render-element',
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
            { path: 'npmInstall', name: 'PluginRenderElementStartFullNpmInstall', component: () => import('@/views/plugin-render-element/start/full/NpmInstall.vue') },
            { path: 'cdnInstall', name: 'PluginRenderElementStartFullCdnInstall', component: () => import('@/views/plugin-render-element/start/full/CdnInstall.vue') }
          ]
        },
        {
          path: 'table',
          component: RouteLayout,
          children: [
            { path: 'npmInstall', name: 'PluginRenderElementStartTableNpmInstall', component: () => import('@/views/plugin-render-element/start/table/NpmInstall.vue') }
          ]
        },
        {
          path: 'design',
          component: RouteLayout,
          children: [
            { path: 'npmInstall', name: 'PluginRenderElementStartDesignNpmInstall', component: () => import('@/views/plugin-render-element/start/design/NpmInstall.vue') }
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
            { path: 'el-input', name: 'PluginRenderElementFormItemTemplateElInput', component: () => import('@/views/plugin-render-element/form/itemTemplate/el-input/CodeExample.vue') },
            { path: 'el-select', name: 'PluginRenderElementFormItemTemplateElSelect', component: () => import('@/views/plugin-render-element/form/itemTemplate/el-select/CodeExample.vue') },
            { path: 'el-switch', name: 'PluginRenderElementFormItemTemplateElSwitch', component: () => import('@/views/plugin-render-element/form/itemTemplate/el-switch/CodeExample.vue') },
            { path: 'el-rate', name: 'PluginRenderElementFormItemTemplateElRate', component: () => import('@/views/plugin-render-element/form/itemTemplate/el-rate/CodeExample.vue') },
            { path: 'readonly', name: 'PluginRenderElementFormItemTemplateReadonly', component: () => import('@/views/plugin-render-element/form/itemTemplate/readonly/CodeExample.vue') }
          ]
        },
        {
          path: 'itemRender',
          component: RouteLayout,
          children: [
            { path: 'el-autocomplete', name: 'PluginRenderElementFormItemRenderElAutocomplete', component: () => import('@/views/plugin-render-element/form/itemRender/el-autocomplete/CodeExample.vue') },
            { path: 'el-input', name: 'PluginRenderElementFormItemRenderElInput', component: () => import('@/views/plugin-render-element/form/itemRender/el-input/CodeExample.vue') },
            { path: 'el-input-number', name: 'PluginRenderElementFormItemRenderElInputNumber', component: () => import('@/views/plugin-render-element/form/itemRender/el-input-number/CodeExample.vue') },
            { path: 'el-select', name: 'PluginRenderElementFormItemRenderElSelect', component: () => import('@/views/plugin-render-element/form/itemRender/el-select/CodeExample.vue') },
            { path: 'el-date-picker', name: 'PluginRenderElementFormItemRenderElDatePicker', component: () => import('@/views/plugin-render-element/form/itemRender/el-date-picker/CodeExample.vue') },
            { path: 'el-time-select', name: 'PluginRenderElementFormItemRenderElTimeSelect', component: () => import('@/views/plugin-render-element/form/itemRender/el-time-select/CodeExample.vue') },
            { path: 'el-cascader', name: 'PluginRenderElementFormItemRenderElCascader', component: () => import('@/views/plugin-render-element/form/itemRender/el-cascader/CodeExample.vue') },
            { path: 'el-switch', name: 'PluginRenderElementFormItemRenderElSwitch', component: () => import('@/views/plugin-render-element/form/itemRender/el-switch/CodeExample.vue') },
            { path: 'el-radio-group', name: 'PluginRenderElementFormItemRenderElRadioGroup', component: () => import('@/views/plugin-render-element/form/itemRender/el-radio-group/CodeExample.vue') },
            { path: 'el-checkbox-group', name: 'PluginRenderElementFormItemRenderElCheckboxGroup', component: () => import('@/views/plugin-render-element/form/itemRender/el-checkbox-group/CodeExample.vue') },
            { path: 'el-rate', name: 'PluginRenderElementFormItemRenderElRate', component: () => import('@/views/plugin-render-element/form/itemRender/el-rate/CodeExample.vue') },
            { path: 'readonly', name: 'PluginRenderElementFormItemRenderReadonly', component: () => import('@/views/plugin-render-element/form/itemRender/readonly/CodeExample.vue') }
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
            { path: 'el-input', name: 'PluginRenderElementTableFilterElInput', component: () => import('@/views/plugin-render-element/table/filter/el-input/CodeExample.vue') },
            { path: 'el-date-picker', name: 'PluginRenderElementTableFilterElDatePicker', component: () => import('@/views/plugin-render-element/table/filter/el-date-picker/CodeExample.vue') },
            {
              path: 'floating',
              component: RouteLayout,
              children: [
                { path: 'el-input', name: 'PluginRenderElementTableFilterFloatingElInput', component: () => import('@/views/plugin-render-element/table/filter/floating/el-input/CodeExample.vue') },
                { path: 'el-input-number', name: 'PluginRenderElementTableFilterFloatingElInputNumber', component: () => import('@/views/plugin-render-element/table/filter/floating/el-input-number/CodeExample.vue') },
                { path: 'el-date-picker', name: 'PluginRenderElementTableFilterFloatingElDatePicker', component: () => import('@/views/plugin-render-element/table/filter/floating/el-date-picker/CodeExample.vue') }
              ]
            }
          ]
        },
        {
          path: 'cell',
          component: RouteLayout,
          children: [
            { path: 'el-switch', name: 'PluginRenderElementTableCellElSwitch', component: () => import('@/views/plugin-render-element/table/cell/el-switch/CodeExample.vue') },
            { path: 'el-rate', name: 'PluginRenderElementTableCellElRate', component: () => import('@/views/plugin-render-element/table/cell/el-rate/CodeExample.vue') }
          ]
        },
        {
          path: 'edit',
          component: RouteLayout,
          children: [
            { path: 'el-input', name: 'PluginRenderElementTableEditElInput', component: () => import('@/views/plugin-render-element/table/edit/el-input/CodeExample.vue') },
            { path: 'el-input-number', name: 'PluginRenderElementTableEditElInputNumber', component: () => import('@/views/plugin-render-element/table/edit/el-input-number/CodeExample.vue') },
            { path: 'el-autocomplete', name: 'PluginRenderElementTableEditElAutocomplete', component: () => import('@/views/plugin-render-element/table/edit/el-autocomplete/CodeExample.vue') },
            { path: 'el-select', name: 'PluginRenderElementTableEditElSelect', component: () => import('@/views/plugin-render-element/table/edit/el-select/CodeExample.vue') },
            { path: 'el-cascader', name: 'PluginRenderElementTableEditElCascader', component: () => import('@/views/plugin-render-element/table/edit/el-cascader/CodeExample.vue') },
            { path: 'el-date-picker', name: 'PluginRenderElementTableEditElDatePicker', component: () => import('@/views/plugin-render-element/table/edit/el-date-picker/CodeExample.vue') },
            { path: 'el-time-select', name: 'PluginRenderElementTableEditElTimeSelect', component: () => import('@/views/plugin-render-element/table/edit/el-time-select/CodeExample.vue') }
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
            { path: 'el-input', name: 'PluginRenderElementGridFilterElInput', component: () => import('@/views/plugin-render-element/grid/filter/el-input/CodeExample.vue') },
            { path: 'el-date-picker', name: 'PluginRenderElementGridFilterElDatePicker', component: () => import('@/views/plugin-render-element/grid/filter/el-date-picker/CodeExample.vue') },
            {
              path: 'floating',
              component: RouteLayout,
              children: [
                { path: 'el-input', name: 'PluginRenderElementGridFilterFloatingElInput', component: () => import('@/views/plugin-render-element/grid/filter/floating/el-input/CodeExample.vue') },
                { path: 'el-input-number', name: 'PluginRenderElementGridFilterFloatingElInputNumber', component: () => import('@/views/plugin-render-element/grid/filter/floating/el-input-number/CodeExample.vue') },
                { path: 'el-date-picker', name: 'PluginRenderElementGridFilterFloatingElDatePicker', component: () => import('@/views/plugin-render-element/grid/filter/floating/el-date-picker/CodeExample.vue') }
              ]
            }
          ]
        },
        {
          path: 'cell',
          component: RouteLayout,
          children: [
            { path: 'el-switch', name: 'PluginRenderElementGridCellElSwitch', component: () => import('@/views/plugin-render-element/grid/cell/el-switch/CodeExample.vue') },
            { path: 'el-rate', name: 'PluginRenderElementGridCellElRate', component: () => import('@/views/plugin-render-element/grid/cell/el-rate/CodeExample.vue') }
          ]
        },
        {
          path: 'edit',
          component: RouteLayout,
          children: [
            { path: 'el-input', name: 'PluginRenderElementGridEditElInput', component: () => import('@/views/plugin-render-element/grid/edit/el-input/CodeExample.vue') },
            { path: 'el-input-number', name: 'PluginRenderElementGridEditElInputNumber', component: () => import('@/views/plugin-render-element/grid/edit/el-input-number/CodeExample.vue') },
            { path: 'el-autocomplete', name: 'PluginRenderElementGridEditElAutocomplete', component: () => import('@/views/plugin-render-element/grid/edit/el-autocomplete/CodeExample.vue') },
            { path: 'el-select', name: 'PluginRenderElementGridEditElSelect', component: () => import('@/views/plugin-render-element/grid/edit/el-select/CodeExample.vue') },
            { path: 'el-cascader', name: 'PluginRenderElementGridEditElCascader', component: () => import('@/views/plugin-render-element/grid/edit/el-cascader/CodeExample.vue') },
            { path: 'el-date-picker', name: 'PluginRenderElementGridEditElDatePicker', component: () => import('@/views/plugin-render-element/grid/edit/el-date-picker/CodeExample.vue') },
            { path: 'el-time-select', name: 'PluginRenderElementGridEditElTimeSelect', component: () => import('@/views/plugin-render-element/grid/edit/el-time-select/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'form-design',
      component: RouteLayout,
      children: [
        { path: 'renderView', name: 'PluginRenderElementFormDesignRenderView', component: () => import('@/views/plugin-render-element/form-design/renderView/CodeExample.vue') }
      ]
    }
  ]
}
