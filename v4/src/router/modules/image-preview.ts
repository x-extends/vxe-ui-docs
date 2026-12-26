import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const imagePreviewRouteConfig: RouteRecordConfig = {
  path: 'image-preview',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentImagePreviewBase', component: () => import('@/views/image-preview/base/CodeExample.vue') },
    { path: 'toolbar', name: 'ComponentImagePreviewToolbar', component: () => import('@/views/image-preview/toolbar/CodeExample.vue') },
    { path: 'mask', name: 'ComponentImagePreviewMask', component: () => import('@/views/image-preview/mask/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentImagePreviewPermissionCode', component: () => import('@/views/image-preview/permissionCode/CodeExample.vue') }
  ]
}
