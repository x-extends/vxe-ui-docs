import { NavVO } from '@/common/nav'

export const pluginRenderAntdNavConfig: NavVO = {
  // 第三方插件 - 渲染 ant-design-vue 组件
  i18nKey: 'app.otherNames.pluginRenderAntd',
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
            { title: 'NPM 安装插件', routerLink: { name: 'PluginRenderAntdStartFullNpmInstall' } },
            { title: 'CDN 安装插件', routerLink: { name: 'PluginRenderAntdStartFullCdnInstall' } }
          ]
        },
        {
          // 仅表格安装
          i18nKey: 'app.aside.menu.useTableInsrall',
          children: [
            { title: 'NPM 安装插件', routerLink: { name: 'PluginRenderAntdStartTableNpmInstall' } }
          ]
        },
        {
          // 设计器安装
          i18nKey: 'app.aside.menu.useDesignInsrall',
          children: [
            { title: 'NPM 安装插件', routerLink: { name: 'PluginRenderAntdStartDesignNpmInstall' } }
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
            // AInput
            { i18nKey: 'app.otherMenu.pluginRenderAntdFormItemTemplateAInput', routerLink: { name: 'PluginRenderAntdFormItemTemplateAInput' } },
            // ASelect
            { i18nKey: 'app.otherMenu.pluginRenderAntdFormItemTemplateASelect', routerLink: { name: 'PluginRenderAntdFormItemTemplateASelect' } },
            // ASwitch
            { i18nKey: 'app.otherMenu.pluginRenderAntdFormItemTemplateASwitch', routerLink: { name: 'PluginRenderAntdFormItemTemplateASwitch' } },
            // 只读模式
            { i18nKey: 'app.otherMenu.pluginRenderAntdFormItemTemplateReadonly', routerLink: { name: 'PluginRenderAntdFormItemTemplateReadonly' } }
          ]
        },
        {
          // 配置式表单
          i18nKey: 'app.otherMenu.pluginFormGrid',
          children: [
            // AInput
            { i18nKey: 'app.otherMenu.pluginRenderAntdFormItemRenderAInput', routerLink: { name: 'PluginRenderAntdFormItemRenderAInput' } },
            // ASelect
            { i18nKey: 'app.otherMenu.pluginRenderAntdFormItemRenderASelect', routerLink: { name: 'PluginRenderAntdFormItemRenderASelect' } },
            // ASwitch
            { i18nKey: 'app.otherMenu.pluginRenderAntdFormItemRenderASwitch', routerLink: { name: 'PluginRenderAntdFormItemRenderASwitch' } },
            // 只读模式
            { i18nKey: 'app.otherMenu.pluginRenderAntdFormItemRenderReadonly', routerLink: { name: 'PluginRenderAntdFormItemRenderReadonly' } }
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
            // AInput
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableFilterAInput', routerLink: { name: 'PluginRenderAntdTableFilterAInput' } },
            // ASelect
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableFilterASelect', routerLink: { name: 'PluginRenderAntdTableFilterASelect' } },
            // ADatePicker
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableFilterADatePicker', routerLink: { name: 'PluginRenderAntdTableFilterADatePicker' } }
          ]
        },
        {
          // 单元格 - 渲染
          i18nKey: 'app.otherMenu.pluginCellRender',
          children: [
            // ASwitch
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableCellASwitch', routerLink: { name: 'PluginRenderAntdTableCellASwitch' } },
            // ARate
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableCellARate', routerLink: { name: 'PluginRenderAntdTableCellARate' } }
          ]
        },
        {
          // 可编辑 - 渲染
          i18nKey: 'app.otherMenu.pluginEditRender',
          children: [
            // AInput
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableEditAInput', routerLink: { name: 'PluginRenderAntdTableEditAInput' } },
            // AInputNumber
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableEditAInputNumber', routerLink: { name: 'PluginRenderAntdTableEditAInputNumber' } },
            // AAutoComplete
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableEditAAutocomplete', routerLink: { name: 'PluginRenderAntdTableEditAAutocomplete' } },
            // ASelect
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableEditASelect', routerLink: { name: 'PluginRenderAntdTableEditASelect' } },
            // ACascader
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableEditACascader', routerLink: { name: 'PluginRenderAntdTableEditACascader' } },
            // ADatePicker
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableEditADatePicker', routerLink: { name: 'PluginRenderAntdTableEditADatePicker' } },
            // ATimePicker
            { i18nKey: 'app.otherMenu.pluginRenderAntdTableEditATimePicker', routerLink: { name: 'PluginRenderAntdTableEditATimePicker' } }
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
            // AInput
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridFilterAInput', routerLink: { name: 'PluginRenderAntdGridFilterAInput' } },
            // ASelect
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridFilterASelect', routerLink: { name: 'PluginRenderAntdGridFilterASelect' } },
            // ADatePicker
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridFilterADatePicker', routerLink: { name: 'PluginRenderAntdGridFilterADatePicker' } }
          ]
        },
        {
          // 单元格 - 渲染
          i18nKey: 'app.otherMenu.pluginCellRender',
          children: [
            // ASwitch
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridCellASwitch', routerLink: { name: 'PluginRenderAntdGridCellASwitch' } },
            // ARate
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridCellARate', routerLink: { name: 'PluginRenderAntdGridCellARate' } }
          ]
        },
        {
          // 可编辑 - 渲染
          i18nKey: 'app.otherMenu.pluginEditRender',
          children: [
            // AInput
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridEditAInput', routerLink: { name: 'PluginRenderAntdGridEditAInput' } },
            // AInputNumber
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridEditAInputNumber', routerLink: { name: 'PluginRenderAntdGridEditAInputNumber' } },
            // AAutoComplete
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridEditAAutocomplete', routerLink: { name: 'PluginRenderAntdGridEditAAutocomplete' } },
            // ASelect
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridEditASelect', routerLink: { name: 'PluginRenderAntdGridEditASelect' } },
            // ACascader
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridEditACascader', routerLink: { name: 'PluginRenderAntdGridEditACascader' } },
            // ADatePicker
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridEditADatePicker', routerLink: { name: 'PluginRenderAntdGridEditADatePicker' } },
            // ATimePicker
            { i18nKey: 'app.otherMenu.pluginRenderAntdGridEditATimePicker', routerLink: { name: 'PluginRenderAntdGridEditATimePicker' } }
          ]
        }
      ]
    },
    {
      // FormDesign 表单设计器
      i18nKey: 'app.otherMenu.pluginFormDesign',
      children: [
        // 渲染视图
        { i18nKey: 'app.otherMenu.pluginRenderAntdFormDesignRenderView', routerLink: { name: 'PluginRenderAntdFormDesignRenderView' } },
        { title: '可视化设计器模板', isTemplate: true, linkUrl: 'https://vxeui.com/design-template/' },
        { title: '零代码平台模板', isEnterprise: true, linkUrl: 'https://vxeui.com/zero-code/' }
      ]
    }
  ]
}
