import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const buttonRouteConfig: RouteRecordConfig = {
  path: 'button',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentButtonSize', component: () => import('@/views/button/size/CodeExample.vue') },
    { path: 'status', name: 'ComponentButtonStatus', component: () => import('@/views/button/status/CodeExample.vue') },
    { path: 'icon', name: 'ComponentButtonIcon', component: () => import('@/views/button/icon/CodeExample.vue') },
    { path: 'circle', name: 'ComponentButtonCircle', component: () => import('@/views/button/circle/CodeExample.vue') },
    { path: 'round', name: 'ComponentButtonRound', component: () => import('@/views/button/round/CodeExample.vue') },
    { path: 'tipIcon', name: 'ComponentButtonTipIcon', component: () => import('@/views/button/tipIcon/CodeExample.vue') },
    { path: 'loading', name: 'ComponentButtonLoading', component: () => import('@/views/button/loading/CodeExample.vue') },
    { path: 'router', name: 'ComponentButtonRouter', component: () => import('@/views/button/router/CodeExample.vue') },
    { path: 'group', name: 'ComponentButtonGroup', component: () => import('@/views/button/group/CodeExample.vue') },
    { path: 'vertical', name: 'ComponentButtonVertical', component: () => import('@/views/button/vertical/CodeExample.vue') },
    { path: 'align', name: 'ComponentButtonAlign', component: () => import('@/views/button/align/CodeExample.vue') },
    { path: 'type', name: 'ComponentButtonType', component: () => import('@/views/button/type/CodeExample.vue') },
    {
      path: 'dropdown',
      component: RouteLayout,
      children: [
        { path: 'options', name: 'ComponentButtonDropdownOptions', component: () => import('@/views/button/dropdown/options/CodeExample.vue') },
        { path: 'status', name: 'ComponentButtonDropdownStatus', component: () => import('@/views/button/dropdown/status/CodeExample.vue') },
        { path: 'trigger', name: 'ComponentButtonDropdownTrigger', component: () => import('@/views/button/dropdown/trigger/CodeExample.vue') },
        { path: 'tipIcon', name: 'ComponentButtonDropdownTipIcon', component: () => import('@/views/button/dropdown/tipIcon/CodeExample.vue') },
        { path: 'placement', name: 'ComponentButtonDropdownPlacement', component: () => import('@/views/button/dropdown/placement/CodeExample.vue') },
        { path: 'teleportTo', name: 'ComponentButtonDropdownTeleportTo', component: () => import('@/views/button/dropdown/teleportTo/CodeExample.vue') },
        { path: 'template', name: 'ComponentButtonDropdownTemplate', component: () => import('@/views/button/dropdown/template/CodeExample.vue') },
        { path: 'permissionCode', name: 'ComponentButtonDropdownPermissionCode', component: () => import('@/views/button/dropdown/permissionCode/CodeExample.vue') }
      ]
    },
    { path: 'disabled', name: 'ComponentButtonDisabled', component: () => import('@/views/button/disabled/CodeExample.vue') },
    { path: 'menu', name: 'ComponentButtonMenu', component: () => import('@/views/button/menu/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentButtonPermissionCode', component: () => import('@/views/button/permissionCode/CodeExample.vue') },
    { path: 'other', name: 'ComponentButtonOther', component: () => import('@/views/button/other/CodeExample.vue') }
  ]
}
