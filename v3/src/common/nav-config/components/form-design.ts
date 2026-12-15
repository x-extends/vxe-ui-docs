import { NavVO, otherUrl } from '@/common/nav'

export const formDesignNavConfig: NavVO = {
  // FormDesign 表单设计器
  i18nKey: 'app.compNames.formDesign',
  icon: 'vxe-icon-association-form',
  children: [
    // { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'form-design' } }, keywords: 'vxe-design' },
    // {
    //   // 使用设计器
    //   i18nKey: 'app.compMenu.formDesignUse',
    //   children: [
    //     {
    //       // 基础配置
    //       i18nKey: 'app.compMenu.formDesignBasicConfig',
    //       children: [
    //         // 内置控件配置
    //         { i18nKey: 'app.compMenu.formDesignBasicsBase', routerLink: { name: 'ComponentFormDesignBasicsBase' } },
    //         // 自定义控件分组
    //         { i18nKey: 'app.compMenu.formDesignBasicsCustomGroup', routerLink: { name: 'ComponentFormDesignBasicsCustomGroup' } },
    //         // 显示样式配置
    //         { i18nKey: 'app.compMenu.formDesignBasicsStyleSetting', routerLink: { name: 'ComponentFormDesignBasicsStyleSetting' } }
    //       ]
    //     },
    //     {
    //       // 右键菜单
    //       i18nKey: 'app.compMenu.formDesignContextMenu',
    //       children: [
    //         // 生成表单视图
    //         { i18nKey: 'app.compMenu.formDesignMenuBasics', routerLink: { name: 'ComponentFormDesignMenuBasics' } }
    //       ]
    //     },
    //     {
    //       // 多端配置
    //       i18nKey: 'app.compMenu.formDesignMultiPlatformConfig',
    //       children: [
    //         // 仅移动端
    //         { i18nKey: 'app.compMenu.formDesignMobile', routerLink: { name: 'ComponentFormDesignMobile' } },
    //         // 同时配置 PC 端和移动端
    //         { i18nKey: 'app.compMenu.formDesignPcAndMobile', routerLink: { name: 'ComponentFormDesignPcAndMobile' } }
    //       ]
    //     },
    //     {
    //       // 视图转换
    //       i18nKey: 'app.compMenu.formDesignViewTransform',
    //       children: [
    //         // 生成表单视图
    //         { i18nKey: 'app.compMenu.formDesignRenderView', routerLink: { name: 'ComponentFormDesignRenderView' } }
    //       ]
    //     },
    //     {
    //       // 自定义插槽模板
    //       i18nKey: 'app.compMenu.formDesignCustomSlotTemplate',
    //       children: [
    //         // 自定义标题模板
    //         { i18nKey: 'app.compMenu.formDesignTemplateTitle', routerLink: { name: 'ComponentFormDesignTemplateTitle' } },
    //         // 自定义标题前缀模板
    //         { i18nKey: 'app.compMenu.formDesignTemplateTitlePrefix', routerLink: { name: 'ComponentFormDesignTemplateTitlePrefix' } },
    //         // 自定义标题后缀模板
    //         { i18nKey: 'app.compMenu.formDesignTemplateTitleSuffix', routerLink: { name: 'ComponentFormDesignTemplateTitleSuffix' } },
    //         // 自定义头部模板
    //         { i18nKey: 'app.compMenu.formDesignTemplateHeader', routerLink: { name: 'ComponentFormDesignTemplateHeader' } }
    //       ]
    //     },
    //     // 集成第三方扩展插件
    //     { i18nKey: 'app.compMenu.formDesignThirdPartyPluginIntegration', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/form-design/renderView`, linkTarget: '_blank' }
    //   ]
    // },
    // {
    //   // 设计器模板
    //   i18nKey: 'app.compMenu.formDesignDesignerTemplate',
    //   children: [
    //     // 可视化设计器模板
    //     { i18nKey: 'app.compMenu.formDesignVisualDesignerTemplate', isTemplate: true, linkUrl: 'https://vxeui.com/design-template/', linkTarget: '_blank' },
    //     // 零代码平台模板
    //     { i18nKey: 'app.compMenu.formDesignZeroCodePlatformTemplate', isEnterprise: true, linkUrl: 'https://vxeui.com/zero-code/', linkTarget: '_blank' }
    //   ]
    // },
    // {
    //   // 渲染器（高阶复用）
    //   i18nKey: 'app.compMenu.formDesignGlobalRenderer',
    //   children: [
    //     { title: 'API', routerLink: { name: 'GlobalRendererFormDesignAPI' } },
    //     {
    //       // 创建控件
    //       i18nKey: 'app.compMenu.formDesignCreateWidget',
    //       children: [
    //         // 单行输入
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignWidgetMyInputWidget', routerLink: { name: 'GlobalRendererFormDesignWidgetMyInputWidget' } },
    //         // 多行输入
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignWidgetMyTextareaWidget', routerLink: { name: 'GlobalRendererFormDesignWidgetMyTextareaWidget' } },
    //         // 下拉框
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignWidgetMySelectWidget', routerLink: { name: 'GlobalRendererFormDesignWidgetMySelectWidget' } },
    //         // 日期选择
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignWidgetMyDatePickerWidget', routerLink: { name: 'GlobalRendererFormDesignWidgetMyDatePickerWidget' } },
    //         // 数值输入
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignWidgetMyNumberInputWidget', routerLink: { name: 'GlobalRendererFormDesignWidgetMyNumberInputWidget' } },
    //         // 金额输入
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignWidgetMyAmountInputWidget', routerLink: { name: 'GlobalRendererFormDesignWidgetMyAmountInputWidget' } },
    //         // 上传附件
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignWidgetMyUploadFileWidget', routerLink: { name: 'GlobalRendererFormDesignWidgetMyUploadFileWidget' } },
    //         // 上传图片
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignWidgetMyUploadImageWidget', routerLink: { name: 'GlobalRendererFormDesignWidgetMyUploadImageWidget' } }
    //       ]
    //     },
    //     {
    //       // 创建表单
    //       i18nKey: 'app.compMenu.formDesignCreateForm',
    //       children: [
    //         // 自定义表单1
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignMyform1', routerLink: { name: 'GlobalRendererFormDesignMyform1' } },
    //         // 自定义表单2
    //         { i18nKey: 'app.compMenu.globalRendererFormDesignMyform2', routerLink: { name: 'GlobalRendererFormDesignMyform2' } }
    //       ]
    //     }
    //   ]
    // }
  ]
}
