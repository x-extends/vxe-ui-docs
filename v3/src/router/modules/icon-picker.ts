import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const iconPickerRouteConfig: RouteRecordConfig = {
  path: 'icon-picker',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      component: RouteLayout,
      children: [
        { path: 'size', name: 'ComponentIconPickerBaseSize', component: () => import('@/views/icon-picker/base/size/CodeExample.vue') },
        { path: 'clearable', name: 'ComponentIconPickerBaseClearable', component: () => import('@/views/icon-picker/base/clearable/CodeExample.vue') },
        { path: 'readonly', name: 'ComponentIconPickerBaseReadonly', component: () => import('@/views/icon-picker/base/readonly/CodeExample.vue') },
        { path: 'disabled', name: 'ComponentIconPickerBaseDisabled', component: () => import('@/views/icon-picker/base/disabled/CodeExample.vue') },
        { path: 'icons', name: 'ComponentIconPickerBaseIcons', component: () => import('@/views/icon-picker/base/icons/CodeExample.vue') },
        { path: 'customIcon', name: 'ComponentIconPickerBaseCustomIcon', component: () => import('@/views/icon-picker/base/customIcon/CodeExample.vue') },
        { path: 'title', name: 'ComponentIconPickerBaseTitle', component: () => import('@/views/icon-picker/base/title/CodeExample.vue') },
        { path: 'color', name: 'ComponentIconPickerBaseColor', component: () => import('@/views/icon-picker/base/color/CodeExample.vue') },
        { path: 'empty', name: 'ComponentIconPickerBaseEmpty', component: () => import('@/views/icon-picker/base/empty/CodeExample.vue') }
      ]
    },
    {
      path: 'search',
      component: RouteLayout,
      children: [
        { path: 'filterable', name: 'ComponentIconPickerSearchFilterable', component: () => import('@/views/icon-picker/search/filterable/CodeExample.vue') },
        { path: 'filterMethod', name: 'ComponentIconPickerSearchFilterMethod', component: () => import('@/views/icon-picker/search/filterMethod/CodeExample.vue') }
      ]
    },
    {
      path: 'popup',
      component: RouteLayout,
      children: [
        { path: 'wh', name: 'ComponentIconPickerPopupWh', component: () => import('@/views/icon-picker/popup/wh/CodeExample.vue') },
        { path: 'chunkSize', name: 'ComponentIconPickerPopupChunkSize', component: () => import('@/views/icon-picker/popup/chunkSize/CodeExample.vue') }
      ]
    },
    { path: 'permissionCode', name: 'ComponentIconPickerPermissionCode', component: () => import('@/views/icon-picker/permissionCode/CodeExample.vue') }
  ]
}
