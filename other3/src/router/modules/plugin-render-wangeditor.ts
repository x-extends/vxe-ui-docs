import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const pluginRenderWangEditorRouteConfig: RouteRecordConfig = {
  path: '/plugin-render-wangeditor',
  component: PageLayout,
  children: [
    { path: 'install', redirect: { name: 'PluginRenderWangEditorStartNpmInstall' } },
    {
      path: 'start',
      component: RouteLayout,
      children: [
        { path: 'npmInstall', name: 'PluginRenderWangEditorStartNpmInstall', component: () => import('@/views/plugin-render-wangeditor/start/NpmInstall.vue') },
        { path: 'cdnInstall', name: 'PluginRenderWangEditorStartCdnInstall', component: () => import('@/views/plugin-render-wangeditor/start/CdnInstall.vue') }
      ]
    },
    {
      path: 'form',
      component: RouteLayout,
      children: [
        {
          path: 'itemTemplate',
          component: RouteLayout,
          children: [
            { path: 'wang-editor', name: 'PluginRenderWangEditorFormItemTemplateWangEditor', component: () => import('@/views/plugin-render-wangeditor/form/itemTemplate/wang-editor/CodeExample.vue') }
          ]
        },
        {
          path: 'itemRender',
          component: RouteLayout,
          children: [
            { path: 'wang-editor', name: 'PluginRenderWangEditorFormItemRenderWangEditor', component: () => import('@/views/plugin-render-wangeditor/form/itemRender/wang-editor/CodeExample.vue') }
          ]
        }
      ]
    }
    // {
    //   path: 'form-design',
    //   component: RouteLayout,
    //   children: [
    //     {
    //       path: 'renderView',
    //       name: 'PluginRenderWangEditorFormDesignRenderView',
    //       component: () => import('@/views/plugin-render-wangeditor/form-design/renderView/CodeExample.vue')
    //     }
    //   ]
    // }
  ]
}
