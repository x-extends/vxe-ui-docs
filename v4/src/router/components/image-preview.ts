import { RouteRecordConfig } from '../conf'

export const imagePreviewRouteConfig: RouteRecordConfig = {
  path: 'image-preview',
  name: 'ComponentImagePreview',
  component: () => import('@/views/image-preview/CodeExample.vue')
}
