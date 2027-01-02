import { NavVO } from '@/common/nav'

export const pluginRenderWangEditorNavConfig: NavVO = {
  // 第三方插件 - 渲染 wangEditor 富文本
  i18nKey: 'app.otherNames.pluginRenderWangeditor',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        // NPM 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderWangEditorStartNpmInstall', routerLink: { name: 'PluginRenderWangEditorStartNpmInstall' } },
        // CDN 安装插件
        { i18nKey: 'app.otherMenu.pluginRenderWangEditorStartCdnInstall', routerLink: { name: 'PluginRenderWangEditorStartCdnInstall' } }
      ]
    },
    {
      // Form 表单
      i18nKey: 'app.otherMenu.pluginForm',
      children: [
        // WangEditor 基础表单
        { i18nKey: 'app.otherMenu.pluginRenderWangEditorFormItemTemplateWangEditor', routerLink: { name: 'PluginRenderWangEditorFormItemTemplateWangEditor' } },
        // WangEditor 配置式表单
        { i18nKey: 'app.otherMenu.pluginRenderWangEditorFormItemRenderWangEditor', routerLink: { name: 'PluginRenderWangEditorFormItemRenderWangEditor' } }
      ]
    },
    {
      // FormDesign 表单设计器
      i18nKey: 'app.otherMenu.pluginFormDesign',
      children: [
        // 渲染视图
        { i18nKey: 'app.otherMenu.pluginRenderWangEditorFormDesignRenderView', routerLink: { name: 'PluginRenderWangEditorFormDesignRenderView' } },
        { title: '可视化设计器模板', isTemplate: true, linkUrl: 'https://vxeui.com/design-template/' },
        { title: '零代码平台模板', isEnterprise: true, linkUrl: 'https://vxeui.com/zero-code/' }
      ]
    }
  ]
}
