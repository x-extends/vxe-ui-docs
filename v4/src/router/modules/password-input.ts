import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const passwordInputRouteConfig: RouteRecordConfig = {
  path: 'password-input',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentPasswordInputSize', component: () => import('@/views/password-input/size/CodeExample.vue') },
    { path: 'clearable', name: 'ComponentPasswordInputClearable', component: () => import('@/views/password-input/clearable/CodeExample.vue') },
    { path: 'readonly', name: 'ComponentPasswordInputReadonly', component: () => import('@/views/password-input/readonly/CodeExample.vue') },
    { path: 'editable', name: 'ComponentPasswordInputEditable', component: () => import('@/views/password-input/editable/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentPasswordInputDisabled', component: () => import('@/views/password-input/disabled/CodeExample.vue') },
    { path: 'width', name: 'ComponentPasswordInputWidth', component: () => import('@/views/password-input/width/CodeExample.vue') },
    { path: 'icon', name: 'ComponentPasswordInputIcon', component: () => import('@/views/password-input/icon/CodeExample.vue') },
    { path: 'floatContent', name: 'ComponentPasswordInputFloatContent', component: () => import('@/views/password-input/floatContent/CodeExample.vue') },
    { path: 'floatAlign', name: 'ComponentPasswordInputFloatAlign', component: () => import('@/views/password-input/floatAlign/CodeExample.vue') },
    // { path: 'showTip', name: 'ComponentPasswordInputShowTip', component: () => import('@/views/password-input/showTip/CodeExample.vue') },
    { path: 'controls', name: 'ComponentPasswordInputControls', component: () => import('@/views/password-input/controls/CodeExample.vue') },
    { path: 'template', name: 'ComponentPasswordInputTemplate', component: () => import('@/views/password-input/template/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentPasswordInputPermissionCode', component: () => import('@/views/password-input/permissionCode/CodeExample.vue') }
  ]
}
