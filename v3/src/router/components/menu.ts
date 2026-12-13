import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const menuRouteConfig: RouteRecordConfig = {
  path: 'menu',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentMenuBase',
      component: () => import('@/views/menu/base/CodeExample.vue')
    },
    {
      path: 'loading',
      name: 'ComponentMenuLoading',
      component: () => import('@/views/menu/loading/CodeExample.vue')
    },
    {
      path: 'icon',
      name: 'ComponentMenuIcon',
      component: () => import('@/views/menu/icon/CodeExample.vue')
    },
    {
      path: 'accordion',
      name: 'ComponentMenuAccordion',
      component: () => import('@/views/menu/accordion/CodeExample.vue')
    },
    {
      path: 'collapsed',
      name: 'ComponentMenuCollapsed',
      component: () => import('@/views/menu/collapsed/CodeExample.vue')
    },
    { path: 'linkUrl', name: 'ComponentMenuLinkUrl', component: () => import('@/views/menu/linkUrl/CodeExample.vue') },
    {
      path: 'routerLink',
      name: 'ComponentMenuRouterLink',
      component: () => import('@/views/menu/routerLink/CodeExample.vue')
    },
    {
      path: 'permissionCode',
      name: 'ComponentMenuPermissionCode',
      component: () => import('@/views/menu/permissionCode/CodeExample.vue')
    },
    {
      path: 'menu',
      component: RouteLayout,
      children: [
        { path: 'basics', name: 'ComponentMenuMenuBasics', component: () => import('@/views/menu/menu/basics/CodeExample.vue') },
        { path: 'icon', name: 'ComponentMenuMenuIcon', component: () => import('@/views/menu/menu/icon/CodeExample.vue') },
        { path: 'disabled', name: 'ComponentMenuMenuDisabled', component: () => import('@/views/menu/menu/disabled/CodeExample.vue') },
        { path: 'visible', name: 'ComponentMenuMenuVisible', component: () => import('@/views/menu/menu/visible/CodeExample.vue') },
        { path: 'loading', name: 'ComponentMenuMenuLoading', component: () => import('@/views/menu/menu/loading/CodeExample.vue') },
        { path: 'visibleMethod', name: 'ComponentMenuMenuVisibleMethod', component: () => import('@/views/menu/menu/visibleMethod/CodeExample.vue') }
      ]
    },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'icon', name: 'ComponentMenuTemplateIcon', component: () => import('@/views/menu/template/icon/CodeExample.vue') },
        { path: 'title', name: 'ComponentMenuTemplateTitle', component: () => import('@/views/menu/template/title/CodeExample.vue') },
        { path: 'option', name: 'ComponentMenuTemplateOption', component: () => import('@/views/menu/template/option/CodeExample.vue') }
      ]
    }
  ]
}
