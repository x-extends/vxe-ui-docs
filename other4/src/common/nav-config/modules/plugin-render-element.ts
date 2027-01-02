import { NavVO } from '@/common/nav'

export const pluginRenderElementNavConfig: NavVO = {
  // 第三方插件 - 渲染 element 组件
  i18nKey: 'app.otherNames.pluginRenderElement',
  isExpand: false,
  children: [
    {
      // 开发指南
      i18nKey: 'app.otherMenu.pluginDevGuide',
      children: [
        {
          // 默认安装
          i18nKey: 'app.aside.menu.fullInsrall',
          children: [
            { title: 'NPM 安装插件', routerLink: { name: 'PluginRenderElementStartFullNpmInstall' } },
            { title: 'CDN 安装插件', routerLink: { name: 'PluginRenderElementStartFullCdnInstall' } }
          ]
        },
        {
          // 仅表格安装
          i18nKey: 'app.aside.menu.useTableInsrall',
          children: [
            { title: 'NPM 安装插件', routerLink: { name: 'PluginRenderElementStartTableNpmInstall' } }
          ]
        },
        {
          // 设计器安装
          i18nKey: 'app.aside.menu.useDesignInsrall',
          children: [
            { title: 'NPM 安装插件', routerLink: { name: 'PluginRenderElementStartDesignNpmInstall' } }
          ]
        }
      ]
    },
    {
      // Form 表单
      i18nKey: 'app.otherMenu.pluginForm',
      children: [
        {
          // 基础表单
          i18nKey: 'app.otherMenu.pluginFormBase',
          children: [
            // ElInput
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemTemplateElInput', routerLink: { name: 'PluginRenderElementFormItemTemplateElInput' } },
            // ElSelect
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemTemplateElSelect', routerLink: { name: 'PluginRenderElementFormItemTemplateElSelect' } },
            // ElSwitch
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemTemplateElSwitch', routerLink: { name: 'PluginRenderElementFormItemTemplateElSwitch' } },
            // ElRate
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemTemplateElRate', routerLink: { name: 'PluginRenderElementFormItemTemplateElRate' } },
            // 只读模式
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemTemplateReadonly', routerLink: { name: 'PluginRenderElementFormItemTemplateReadonly' } }
          ]
        },
        {
          // 配置式表单
          i18nKey: 'app.otherMenu.pluginFormGrid',
          children: [
            // ElAutocomplete
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElAutocomplete', routerLink: { name: 'PluginRenderElementFormItemRenderElAutocomplete' } },
            // ElInput
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElInput', routerLink: { name: 'PluginRenderElementFormItemRenderElInput' } },
            // ElInputNumber
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElInputNumber', routerLink: { name: 'PluginRenderElementFormItemRenderElInputNumber' } },
            // ElSelect
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElSelect', routerLink: { name: 'PluginRenderElementFormItemRenderElSelect' } },
            // ElDatePicker
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElDatePicker', routerLink: { name: 'PluginRenderElementFormItemRenderElDatePicker' } },
            // ElTimePicker
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElTimeSelect', routerLink: { name: 'PluginRenderElementFormItemRenderElTimeSelect' } },
            // ElCascader
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElCascader', routerLink: { name: 'PluginRenderElementFormItemRenderElCascader' } },
            // ElSwitch
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElSwitch', routerLink: { name: 'PluginRenderElementFormItemRenderElSwitch' } },
            // ElRadioGroup
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElRadioGroup', routerLink: { name: 'PluginRenderElementFormItemRenderElRadioGroup' } },
            // ElCheckboxGroup
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElCheckboxGroup', routerLink: { name: 'PluginRenderElementFormItemRenderElCheckboxGroup' } },
            // ElRate
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderElRate', routerLink: { name: 'PluginRenderElementFormItemRenderElRate' } },
            // 只读模式
            { i18nKey: 'app.otherMenu.pluginRenderElementFormItemRenderReadonly', routerLink: { name: 'PluginRenderElementFormItemRenderReadonly' } }
          ]
        }
      ]
    },
    {
      // Table 基础表格
      i18nKey: 'app.otherMenu.pluginTableBase',
      children: [
        {
          // 筛选 - 渲染
          i18nKey: 'app.otherMenu.pluginFilterRender',
          children: [
            // ElInput
            { i18nKey: 'app.otherMenu.pluginRenderElementTableFilterElInput', routerLink: { name: 'PluginRenderElementTableFilterElInput' } },
            // ElDatePicker
            { i18nKey: 'app.otherMenu.pluginRenderElementTableFilterElDatePicker', routerLink: { name: 'PluginRenderElementTableFilterElDatePicker' } },
            {
              // 浮动筛选
              i18nKey: 'app.otherMenu.pluginFilterFloating',
              children: [
                // ElInput
                { i18nKey: 'app.otherMenu.pluginRenderElementTableFilterFloatingElInput', routerLink: { name: 'PluginRenderElementTableFilterFloatingElInput' } },
                // ElInputNumber
                { i18nKey: 'app.otherMenu.pluginRenderElementTableFilterFloatingElInputNumber', routerLink: { name: 'PluginRenderElementTableFilterFloatingElInputNumber' } },
                // ElDatePicker
                { i18nKey: 'app.otherMenu.pluginRenderElementTableFilterFloatingElDatePicker', routerLink: { name: 'PluginRenderElementTableFilterFloatingElDatePicker' } }
              ]
            }
          ]
        },
        {
          // 单元格 - 渲染
          i18nKey: 'app.otherMenu.pluginCellRender',
          children: [
            // ElSwitch
            { i18nKey: 'app.otherMenu.pluginRenderElementTableCellElSwitch', routerLink: { name: 'PluginRenderElementTableCellElSwitch' } },
            // ElRate
            { i18nKey: 'app.otherMenu.pluginRenderElementTableCellElRate', routerLink: { name: 'PluginRenderElementTableCellElRate' } }
          ]
        },
        {
          // 可编辑 - 渲染
          i18nKey: 'app.otherMenu.pluginEditRender',
          children: [
            // ElInput
            { i18nKey: 'app.otherMenu.pluginRenderElementTableEditElInput', routerLink: { name: 'PluginRenderElementTableEditElInput' } },
            // ElInputNumber
            { i18nKey: 'app.otherMenu.pluginRenderElementTableEditElInputNumber', routerLink: { name: 'PluginRenderElementTableEditElInputNumber' } },
            // ElAutocomplete
            { i18nKey: 'app.otherMenu.pluginRenderElementTableEditElAutocomplete', routerLink: { name: 'PluginRenderElementTableEditElAutocomplete' } },
            // ElSelect
            { i18nKey: 'app.otherMenu.pluginRenderElementTableEditElSelect', routerLink: { name: 'PluginRenderElementTableEditElSelect' } },
            // ElCascader
            { i18nKey: 'app.otherMenu.pluginRenderElementTableEditElCascader', routerLink: { name: 'PluginRenderElementTableEditElCascader' } },
            // ElDatePicker
            { i18nKey: 'app.otherMenu.pluginRenderElementTableEditElDatePicker', routerLink: { name: 'PluginRenderElementTableEditElDatePicker' } },
            // ElTimePicker
            { i18nKey: 'app.otherMenu.pluginRenderElementTableEditElTimeSelect', routerLink: { name: 'PluginRenderElementTableEditElTimeSelect' } }
          ]
        }
      ]
    },
    {
      // Grid 配置式表格
      i18nKey: 'app.otherMenu.pluginGrid',
      children: [
        {
          // 筛选 - 渲染
          i18nKey: 'app.otherMenu.pluginFilterRender',
          children: [
            // ElInput
            { i18nKey: 'app.otherMenu.pluginRenderElementGridFilterElInput', routerLink: { name: 'PluginRenderElementGridFilterElInput' } },
            // ElDatePicker
            { i18nKey: 'app.otherMenu.pluginRenderElementGridFilterElDatePicker', routerLink: { name: 'PluginRenderElementGridFilterElDatePicker' } },
            {
              // 浮动筛选
              i18nKey: 'app.otherMenu.pluginFilterFloating',
              children: [
                // ElInput
                { i18nKey: 'app.otherMenu.pluginRenderElementGridFilterFloatingElInput', routerLink: { name: 'PluginRenderElementGridFilterFloatingElInput' } },
                // ElInputNumber
                { i18nKey: 'app.otherMenu.pluginRenderElementGridFilterFloatingElInputNumber', routerLink: { name: 'PluginRenderElementGridFilterFloatingElInputNumber' } },
                // ElDatePicker
                { i18nKey: 'app.otherMenu.pluginRenderElementGridFilterFloatingElDatePicker', routerLink: { name: 'PluginRenderElementGridFilterFloatingElDatePicker' } }
              ]
            }
          ]
        },
        {
          // 单元格 - 渲染
          i18nKey: 'app.otherMenu.pluginCellRender',
          children: [
            // ElSwitch
            { i18nKey: 'app.otherMenu.pluginRenderElementGridCellElSwitch', routerLink: { name: 'PluginRenderElementGridCellElSwitch' } },
            // ElRate
            { i18nKey: 'app.otherMenu.pluginRenderElementGridCellElRate', routerLink: { name: 'PluginRenderElementGridCellElRate' } }
          ]
        },
        {
          // 可编辑 - 渲染
          i18nKey: 'app.otherMenu.pluginEditRender',
          children: [
            // ElInput
            { i18nKey: 'app.otherMenu.pluginRenderElementGridEditElInput', routerLink: { name: 'PluginRenderElementGridEditElInput' } },
            // ElInputNumber
            { i18nKey: 'app.otherMenu.pluginRenderElementGridEditElInputNumber', routerLink: { name: 'PluginRenderElementGridEditElInputNumber' } },
            // ElAutocomplete
            { i18nKey: 'app.otherMenu.pluginRenderElementGridEditElAutocomplete', routerLink: { name: 'PluginRenderElementGridEditElAutocomplete' } },
            // ElSelect
            { i18nKey: 'app.otherMenu.pluginRenderElementGridEditElSelect', routerLink: { name: 'PluginRenderElementGridEditElSelect' } },
            // ElCascader
            { i18nKey: 'app.otherMenu.pluginRenderElementGridEditElCascader', routerLink: { name: 'PluginRenderElementGridEditElCascader' } },
            // ElDatePicker
            { i18nKey: 'app.otherMenu.pluginRenderElementGridEditElDatePicker', routerLink: { name: 'PluginRenderElementGridEditElDatePicker' } },
            // ElTimePicker
            { i18nKey: 'app.otherMenu.pluginRenderElementGridEditElTimeSelect', routerLink: { name: 'PluginRenderElementGridEditElTimeSelect' } }
          ]
        }
      ]
    },
    {
      // FormDesign 表单设计器
      i18nKey: 'app.otherMenu.pluginFormDesign',
      children: [
        // 渲染视图
        { i18nKey: 'app.otherMenu.pluginRenderElementFormDesignRenderView', routerLink: { name: 'PluginRenderElementFormDesignRenderView' } },
        { title: '可视化设计器模板', isTemplate: true, linkUrl: 'https://vxeui.com/design-template/' },
        { title: '零代码平台模板', isEnterprise: true, linkUrl: 'https://vxeui.com/zero-code/' }
      ]
    }
  ]
}
