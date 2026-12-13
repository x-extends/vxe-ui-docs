import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const numberInputRouteConfig: RouteRecordConfig = {
  path: 'number-input',
  component: RouteLayout,
  children: [
    {
      path: 'number',
      component: RouteLayout,
      children: [
        { path: 'size', name: 'ComponentNumberInputNumberSize', component: () => import('@/views/number-input/number/size/CodeExample.vue') },
        {
          path: 'base',
          name: 'ComponentNumberInputNumberBase',
          component: () => import('@/views/number-input/number/base/CodeExample.vue')
        },
        {
          path: 'clearable',
          name: 'ComponentNumberInputNumberClearable',
          component: () => import('@/views/number-input/number/clearable/CodeExample.vue')
        },
        {
          path: 'readonly',
          name: 'ComponentNumberInputNumberReadonly',
          component: () => import('@/views/number-input/number/readonly/CodeExample.vue')
        },
        { path: 'width', name: 'ComponentNumberInputNumberWidth', component: () => import('@/views/number-input/number/width/CodeExample.vue') },
        { path: 'negative', name: 'ComponentNumberInputNumberNegative', component: () => import('@/views/number-input/number/negative/CodeExample.vue') },
        {
          path: 'step',
          name: 'ComponentNumberInputNumberStep',
          component: () => import('@/views/number-input/number/step/CodeExample.vue')
        },
        {
          path: 'range',
          name: 'ComponentNumberInputNumberRange',
          component: () => import('@/views/number-input/number/range/CodeExample.vue')
        },
        {
          path: 'controls',
          name: 'ComponentNumberInputNumberControls',
          component: () => import('@/views/number-input/number/controls/CodeExample.vue')
        },
        {
          path: 'layout',
          name: 'ComponentNumberInputNumberLayout',
          component: () => import('@/views/number-input/number/layout/CodeExample.vue')
        },
        {
          path: 'controlIcon',
          name: 'ComponentNumberInputNumberControlIcon',
          component: () => import('@/views/number-input/number/controlIcon/CodeExample.vue')
        },
        {
          path: 'icon',
          name: 'ComponentNumberInputNumberIcon',
          component: () => import('@/views/number-input/number/icon/CodeExample.vue')
        },
        { path: 'floatContent', name: 'ComponentNumberInputNumberFloatContent', component: () => import('@/views/number-input/number/floatContent/CodeExample.vue') },
        { path: 'showTip', name: 'ComponentNumberInputNumberShowTip', component: () => import('@/views/number-input/number/showTip/CodeExample.vue') },
        {
          path: 'template',
          name: 'ComponentNumberInputNumberTemplate',
          component: () => import('@/views/number-input/number/template/CodeExample.vue')
        }
      ]
    },
    {
      path: 'integer',
      component: RouteLayout,
      children: [
        {
          path: 'base',
          name: 'ComponentNumberInputIntegerBase',
          component: () => import('@/views/number-input/integer/base/CodeExample.vue')
        },
        {
          path: 'clearable',
          name: 'ComponentNumberInputIntegerClearable',
          component: () => import('@/views/number-input/integer/clearable/CodeExample.vue')
        },
        {
          path: 'readonly',
          name: 'ComponentNumberInputIntegerReadonly',
          component: () => import('@/views/number-input/integer/readonly/CodeExample.vue')
        },
        { path: 'negative', name: 'ComponentNumberInputIntegerNegative', component: () => import('@/views/number-input/integer/negative/CodeExample.vue') },
        {
          path: 'step',
          name: 'ComponentNumberInputIntegerStep',
          component: () => import('@/views/number-input/integer/step/CodeExample.vue')
        },
        {
          path: 'range',
          name: 'ComponentNumberInputIntegerRange',
          component: () => import('@/views/number-input/integer/range/CodeExample.vue')
        },
        {
          path: 'controls',
          name: 'ComponentNumberInputIntegerControls',
          component: () => import('@/views/number-input/integer/controls/CodeExample.vue')
        }
      ]
    },
    {
      path: 'float',
      component: RouteLayout,
      children: [
        {
          path: 'base',
          name: 'ComponentNumberInputFloatBase',
          component: () => import('@/views/number-input/float/base/CodeExample.vue')
        },
        {
          path: 'clearable',
          name: 'ComponentNumberInputFloatClearable',
          component: () => import('@/views/number-input/float/clearable/CodeExample.vue')
        },
        {
          path: 'readonly',
          name: 'ComponentNumberInputFloatReadonly',
          component: () => import('@/views/number-input/float/readonly/CodeExample.vue')
        },
        {
          path: 'digits',
          name: 'ComponentNumberInputFloatDigits',
          component: () => import('@/views/number-input/float/digits/CodeExample.vue')
        },
        { path: 'mode', name: 'ComponentNumberInputFloatMode', component: () => import('@/views/number-input/float/mode/CodeExample.vue') },
        {
          path: 'step',
          name: 'ComponentNumberInputFloatStep',
          component: () => import('@/views/number-input/float/step/CodeExample.vue')
        },
        {
          path: 'range',
          name: 'ComponentNumberInputFloatRange',
          component: () => import('@/views/number-input/float/range/CodeExample.vue')
        },
        {
          path: 'autoFill',
          name: 'ComponentNumberInputFloatAutoFill',
          component: () => import('@/views/number-input/float/autoFill/CodeExample.vue')
        },
        {
          path: 'controls',
          name: 'ComponentNumberInputFloatControls',
          component: () => import('@/views/number-input/float/controls/CodeExample.vue')
        }
      ]
    },
    {
      path: 'amount',
      component: RouteLayout,
      children: [
        {
          path: 'base',
          name: 'ComponentNumberInputAmountBase',
          component: () => import('@/views/number-input/amount/base/CodeExample.vue')
        },
        {
          path: 'align',
          name: 'ComponentNumberInputAmountAlign',
          component: () => import('@/views/number-input/amount/align/CodeExample.vue')
        },
        {
          path: 'clearable',
          name: 'ComponentNumberInputAmountClearable',
          component: () => import('@/views/number-input/amount/clearable/CodeExample.vue')
        },
        {
          path: 'readonly',
          name: 'ComponentNumberInputAmountReadonly',
          component: () => import('@/views/number-input/amount/readonly/CodeExample.vue')
        },
        { path: 'negative', name: 'ComponentNumberInputAmountNegative', component: () => import('@/views/number-input/amount/negative/CodeExample.vue') },
        {
          path: 'digits',
          name: 'ComponentNumberInputAmountDigits',
          component: () => import('@/views/number-input/amount/digits/CodeExample.vue')
        },
        { path: 'mode', name: 'ComponentNumberInputAmountMode', component: () => import('@/views/number-input/amount/mode/CodeExample.vue') },
        {
          path: 'showCurrency',
          name: 'ComponentNumberInputAmountShowCurrency',
          component: () => import('@/views/number-input/amount/showCurrency/CodeExample.vue')
        },
        {
          path: 'step',
          name: 'ComponentNumberInputAmountStep',
          component: () => import('@/views/number-input/amount/step/CodeExample.vue')
        },
        {
          path: 'range',
          name: 'ComponentNumberInputAmountRange',
          component: () => import('@/views/number-input/amount/range/CodeExample.vue')
        },
        {
          path: 'autoFill',
          name: 'ComponentNumberInputAmountAutoFill',
          component: () => import('@/views/number-input/amount/autoFill/CodeExample.vue')
        },
        {
          path: 'controls',
          name: 'ComponentNumberInputAmountControls',
          component: () => import('@/views/number-input/amount/controls/CodeExample.vue')
        },
        {
          path: 'layout',
          name: 'ComponentNumberInputAmountLayout',
          component: () => import('@/views/number-input/amount/layout/CodeExample.vue')
        },
        {
          path: 'controlIcon',
          name: 'ComponentNumberInputAmountControlIcon',
          component: () => import('@/views/number-input/amount/controlIcon/CodeExample.vue')
        },
        {
          path: 'icon',
          name: 'ComponentNumberInputAmountIcon',
          component: () => import('@/views/number-input/amount/icon/CodeExample.vue')
        },
        { path: 'floatContent', name: 'ComponentNumberInputAmountFloatContent', component: () => import('@/views/number-input/amount/floatContent/CodeExample.vue') },
        { path: 'showTip', name: 'ComponentNumberInputAmountShowTip', component: () => import('@/views/number-input/amount/showTip/CodeExample.vue') },
        {
          path: 'template',
          name: 'ComponentNumberInputAmountTemplate',
          component: () => import('@/views/number-input/amount/template/CodeExample.vue')
        }
      ]
    }
  ]
}
