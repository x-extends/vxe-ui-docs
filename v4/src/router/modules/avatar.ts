import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const avatarRouteConfig: RouteRecordConfig = {
  path: 'avatar',
  component: RouteLayout,
  children: [
    { path: 'base', name: 'ComponentAvatarBase', component: () => import('@/views/avatar/base/CodeExample.vue') },
    { path: 'size', name: 'ComponentAvatarSize', component: () => import('@/views/avatar/size/CodeExample.vue') },
    { path: 'icon', name: 'ComponentAvatarIcon', component: () => import('@/views/avatar/icon/CodeExample.vue') },
    { path: 'circle', name: 'ComponentAvatarCircle', component: () => import('@/views/avatar/circle/CodeExample.vue') },
    { path: 'status', name: 'ComponentAvatarStatus', component: () => import('@/views/avatar/status/CodeExample.vue') },
    { path: 'dot', name: 'ComponentAvatarDot', component: () => import('@/views/avatar/dot/CodeExample.vue') },
    { path: 'count', name: 'ComponentAvatarCount', component: () => import('@/views/avatar/count/CodeExample.vue') },
    { path: 'content', name: 'ComponentAvatarContent', component: () => import('@/views/avatar/content/CodeExample.vue') },
    { path: 'width-height', name: 'ComponentAvatarWidthHeight', component: () => import('@/views/avatar/width-height/CodeExample.vue') }
  ]
}
