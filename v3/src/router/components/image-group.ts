import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const imageGroupRouteConfig: RouteRecordConfig = {
  path: 'image-group',
  component: RouteLayout,
  children: [
    { path: 'group', name: 'ComponentImageGroupBase', component: () => import('@/views/image-group/base/CodeExample.vue') },
    { path: 'showPreview', name: 'ComponentImageGroupShowPreview', component: () => import('@/views/image-group/showPreview/CodeExample.vue') },
    { path: 'showPrintButton', name: 'ComponentImageGroupShowPrintButton', component: () => import('@/views/image-group/showPrintButton/CodeExample.vue') },
    { path: 'showDownloadButton', name: 'ComponentImageGroupShowDownloadButton', component: () => import('@/views/image-group/showDownloadButton/CodeExample.vue') }
  ]
}
