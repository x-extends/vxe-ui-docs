import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const colorPickerRouteConfig: RouteRecordConfig = {
  path: 'color-picker',
  component: RouteLayout,
  children: [
    {
      path: 'global',
      component: RouteLayout,
      children: [
        { path: 'type', name: 'ComponentUploadGlobalColorType', component: () => import('@/views/color-picker/global/type/CodeExample.vue') },
        { path: 'parse', name: 'ComponentUploadGlobalColorParse', component: () => import('@/views/color-picker/global/parse/CodeExample.vue') },
        { path: 'effect', name: 'ComponentUploadGlobalColorEffect', component: () => import('@/views/color-picker/global/effect/CodeExample.vue') }
      ]
    },
    { path: 'size', name: 'ComponentColorPickerSize', component: () => import('@/views/color-picker/size/CodeExample.vue') },
    { path: 'clearable', name: 'ComponentColorPickerClearable', component: () => import('@/views/color-picker/clearable/CodeExample.vue') },
    { path: 'defaultColor', name: 'ComponentColorPickerDefaultColor', component: () => import('@/views/color-picker/defaultColor/CodeExample.vue') },
    { path: 'colors', name: 'ComponentColorPickerColors', component: () => import('@/views/color-picker/colors/CodeExample.vue') },
    { path: 'rgb', name: 'ComponentColorPickerRgb', component: () => import('@/views/color-picker/rgb/CodeExample.vue') },
    { path: 'hex', name: 'ComponentColorPickerHex', component: () => import('@/views/color-picker/hex/CodeExample.vue') },
    { path: 'showEyeDropper', name: 'ComponentColorPickerShowEyeDropper', component: () => import('@/views/color-picker/showEyeDropper/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentColorPickerPermissionCode', component: () => import('@/views/color-picker/permissionCode/CodeExample.vue') }
  ]
}
