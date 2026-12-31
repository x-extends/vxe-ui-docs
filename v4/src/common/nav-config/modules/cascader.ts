import { NavVO } from '@/common/nav'

export const cascaderNavConfig: NavVO = {
  // Cascader 级联选择
  i18nKey: 'app.compNames.cascader',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'cascader' } } },
    {
      // 基础
      i18nKey: 'app.compMenu.cascaderBase',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.cascaderBaseSize', routerLink: { name: 'ComponentCascaderBaseSize' } },
        // 层级结构
        { i18nKey: 'app.compMenu.cascaderBaseHierarchy', routerLink: { name: 'ComponentCascaderBaseHierarchy' } },
        // 平级结构
        { i18nKey: 'app.compMenu.cascaderBaseLeveling', routerLink: { name: 'ComponentCascaderBaseLeveling' } },
        // 多选
        { i18nKey: 'app.compMenu.cascaderBaseMultiple', routerLink: { name: 'ComponentCascaderBaseMultiple' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.cascaderBaseIcon', routerLink: { name: 'ComponentCascaderBaseIcon' } },
        // 自定义字段
        { i18nKey: 'app.compMenu.cascaderBaseOptionProps', routerLink: { name: 'ComponentCascaderBaseOptionProps' } },
        // 显示完整路径
        { i18nKey: 'app.compMenu.cascaderBaseFullLabel', routerLink: { name: 'ComponentCascaderBaseFullLabel' } },
        // 空状态
        { i18nKey: 'app.compMenu.cascaderBaseEmpty', routerLink: { name: 'ComponentCascaderBaseEmpty' } }
      ]
    },
    {
      // 单选框
      i18nKey: 'app.compMenu.cascaderRadio',
      children: [
        // 显示单选框
        { i18nKey: 'app.compMenu.cascaderRadioBase', routerLink: { name: 'ComponentCascaderRadioBase' } },
        // 选中子节点
        { i18nKey: 'app.compMenu.cascaderRadioTrigger', routerLink: { name: 'ComponentCascaderRadioTrigger' } }
      ]
    },
    {
      // 复选框
      i18nKey: 'app.compMenu.cascaderCheckbox',
      children: [
        // 显示复选框
        { i18nKey: 'app.compMenu.cascaderCheckboxBase', routerLink: { name: 'ComponentCascaderCheckboxBase' } },
        // 节点不关联
        { i18nKey: 'app.compMenu.cascaderCheckboxCheckStrictly', routerLink: { name: 'ComponentCascaderCheckboxCheckStrictly' } },
        // 选中子节点
        { i18nKey: 'app.compMenu.cascaderCheckboxTrigger', routerLink: { name: 'ComponentCascaderCheckboxTrigger' } },
        // 最大可选数量
        { i18nKey: 'app.compMenu.cascaderCheckboxMax', routerLink: { name: 'ComponentCascaderCheckboxMax' } }
      ]
    },
    {
      // 搜索
      i18nKey: 'app.compMenu.cascaderSearch',
      children: [
        // 过滤节点
        { i18nKey: 'app.compMenu.cascaderSearchFilterValue', routerLink: { name: 'ComponentCascaderSearchFilterValue' } },
        // 自定义过滤方法
        { i18nKey: 'app.compMenu.cascaderSearchFilterMethod', routerLink: { name: 'ComponentCascaderSearchFilterMethod' } }
      ]
    },
    {
      // 操作按钮
      i18nKey: 'app.compMenu.cascaderOperBtn',
      children: [
        // 关闭按钮
        { i18nKey: 'app.compMenu.cascaderOperBtnClose', routerLink: { name: 'ComponentCascaderOperBtnClose' } },
        // 多选按钮
        { i18nKey: 'app.compMenu.cascaderOperBtnChecked', routerLink: { name: 'ComponentCascaderOperBtnChecked' } }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.compMenu.cascaderFeatureExamples',
      children: [
        // 省市区
        { i18nKey: 'app.compMenu.cascaderOtherRegion', routerLink: { name: 'ComponentCascaderOtherRegion' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.cascaderPermissionCode', routerLink: { name: 'ComponentCascaderPermissionCode' } }
  ]
}
