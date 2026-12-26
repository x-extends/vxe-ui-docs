import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const inputRouteConfig: RouteRecordConfig = {
  path: 'input',
  component: RouteLayout,
  children: [
    { path: 'size', name: 'ComponentInputSize', component: () => import('@/views/input/size/CodeExample.vue') },
    { path: 'type', name: 'ComponentInputType', component: () => import('@/views/input/type/CodeExample.vue') },
    { path: 'readonly', name: 'ComponentInputReadonly', component: () => import('@/views/input/readonly/CodeExample.vue') },
    { path: 'editable', name: 'ComponentInputEditable', component: () => import('@/views/input/editable/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentInputDisabled', component: () => import('@/views/input/disabled/CodeExample.vue') },
    { path: 'clearable', name: 'ComponentInputClearable', component: () => import('@/views/input/clearable/CodeExample.vue') },
    { path: 'width', name: 'ComponentInputWidth', component: () => import('@/views/input/width/CodeExample.vue') },
    { path: 'trim', name: 'ComponentInputTrim', component: () => import('@/views/input/trim/CodeExample.vue') },
    { path: 'floatContent', name: 'ComponentInputFloatContent', component: () => import('@/views/input/floatContent/CodeExample.vue') },
    { path: 'count', name: 'ComponentInputCount', component: () => import('@/views/input/count/CodeExample.vue') },
    { path: 'prefix', name: 'ComponentInputPrefix', component: () => import('@/views/input/prefix/CodeExample.vue') },
    { path: 'suffix', name: 'ComponentInputSuffix', component: () => import('@/views/input/suffix/CodeExample.vue') },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'prefix', name: 'ComponentInputTemplatePrefix', component: () => import('@/views/input/template/prefix/CodeExample.vue') },
        { path: 'suffix', name: 'ComponentInputTemplateSuffix', component: () => import('@/views/input/template/suffix/CodeExample.vue') }
      ]
    },
    { path: 'permissionCode', name: 'ComponentInputPermissionCode', component: () => import('@/views/input/permissionCode/CodeExample.vue') }
  ]
}
