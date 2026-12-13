import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const inputRouteConfig: RouteRecordConfig = {
  path: 'input',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentInputSize',
      component: () => import('@/views/input/size/CodeExample.vue')
    },
    { path: 'type', name: 'ComponentInputType', component: () => import('@/views/input/type/CodeExample.vue') },
    { path: 'readonly', name: 'ComponentInputReadonly', component: () => import('@/views/input/readonly/CodeExample.vue') },
    { path: 'editable', name: 'ComponentInputEditable', component: () => import('@/views/input/editable/CodeExample.vue') },
    { path: 'disabled', name: 'ComponentInputDisabled', component: () => import('@/views/input/disabled/CodeExample.vue') },
    { path: 'clearable', name: 'ComponentInputClearable', component: () => import('@/views/input/clearable/CodeExample.vue') },
    { path: 'width', name: 'ComponentInputWidth', component: () => import('@/views/input/width/CodeExample.vue') },
    { path: 'trim', name: 'ComponentInputTrim', component: () => import('@/views/input/trim/CodeExample.vue') },
    // {
    //   path: 'password',
    //   name: 'ComponentInputPassword',
    //   component: () => import('@/views/input/password/CodeExample.vue')
    // },
    // {
    //   path: 'date',
    //   name: 'ComponentInputDate',
    //   component: () => import('@/views/input/date/CodeExample.vue')
    // },
    // {
    //   path: 'week',
    //   name: 'ComponentInputWeek',
    //   component: () => import('@/views/input/week/CodeExample.vue')
    // },
    // {
    //   path: 'month',
    //   name: 'ComponentInputMonth',
    //   component: () => import('@/views/input/month/CodeExample.vue')
    // },
    // {
    //   path: 'quarter',
    //   name: 'ComponentInputQuarter',
    //   component: () => import('@/views/input/quarter/CodeExample.vue')
    // },
    // {
    //   path: 'year',
    //   name: 'ComponentInputYear',
    //   component: () => import('@/views/input/year/CodeExample.vue')
    // },
    // {
    //   path: 'time',
    //   name: 'ComponentInputTime',
    //   component: () => import('@/views/input/time/CodeExample.vue')
    // },
    // {
    //   path: 'datetime',
    //   name: 'ComponentInputDatetime',
    //   component: () => import('@/views/input/datetime/CodeExample.vue')
    // },
    // {
    //   path: 'number',
    //   name: 'ComponentInputNumber',
    //   component: () => import('@/views/input/number/CodeExample.vue')
    // },
    // {
    //   path: 'integer',
    //   name: 'ComponentInputInteger',
    //   component: () => import('@/views/input/integer/CodeExample.vue')
    // },
    // {
    //   path: 'float',
    //   name: 'ComponentInputFloat',
    //   component: () => import('@/views/input/float/CodeExample.vue')
    // },
    { path: 'floatContent', name: 'ComponentInputFloatContent', component: () => import('@/views/input/floatContent/CodeExample.vue') },
    {
      path: 'count',
      name: 'ComponentInputCount',
      component: () => import('@/views/input/count/CodeExample.vue')
    },
    {
      path: 'prefix',
      name: 'ComponentInputPrefix',
      component: () => import('@/views/input/prefix/CodeExample.vue')
    },
    {
      path: 'suffix',
      name: 'ComponentInputSuffix',
      component: () => import('@/views/input/suffix/CodeExample.vue')
    },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        {
          path: 'prefix',
          name: 'ComponentInputTemplatePrefix',
          component: () => import('@/views/input/template/prefix/CodeExample.vue')
        },
        {
          path: 'suffix',
          name: 'ComponentInputTemplateSuffix',
          component: () => import('@/views/input/template/suffix/CodeExample.vue')
        }
      ]
    }
  ]
}
