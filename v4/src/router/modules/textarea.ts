import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const textareaRouteConfig: RouteRecordConfig = {
  path: 'textarea',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentTextareaSize', component: () => import('@/views/textarea/size/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentTextareaDisabled', component: () => import('@/views/textarea/disabled/CodeExample.vue') },
    { path: 'readonly', name: 'ComponentTextareaReadonly', component: () => import('@/views/textarea/readonly/CodeExample.vue') },
    { path: 'editable', name: 'ComponentTextareaEditable', component: () => import('@/views/textarea/editable/CodeExample.vue') },
    { path: 'clearable', name: 'ComponentTextareaClearable', component: () => import('@/views/textarea/clearable/CodeExample.vue') },
    { path: 'trim', name: 'ComponentTextareaTrim', component: () => import('@/views/textarea/trim/CodeExample.vue') },
    { path: 'count', name: 'ComponentTextareaCount', component: () => import('@/views/textarea/count/CodeExample.vue') },
    { path: 'autosize', name: 'ComponentTextareaAutosize', component: () => import('@/views/textarea/autosize/CodeExample.vue') },
    { path: 'resize', name: 'ComponentTextareaResize', component: () => import('@/views/textarea/resize/CodeExample.vue') },
    { path: 'permissionCode', name: 'ComponentTextareaPermissionCode', component: () => import('@/views/textarea/permissionCode/CodeExample.vue') }
  ]
}
