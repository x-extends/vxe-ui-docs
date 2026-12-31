import { NavVO } from '@/common/nav'

export const treeSelectNavConfig: NavVO = {
  // TreeSelect 下拉树选择
  i18nKey: 'app.compNames.treeSelect',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tree-select' } } },
    {
      // 基础
      i18nKey: 'app.compMenu.treeSelectBase',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.treeSelectBaseSize', routerLink: { name: 'ComponentTreeSelectBaseSize' } },
        // 加载中
        { i18nKey: 'app.compMenu.treeSelectBaseLoading', routerLink: { name: 'ComponentTreeSelectBaseLoading' } },
        // 层级结构
        { i18nKey: 'app.compMenu.treeSelectBaseHierarchy', routerLink: { name: 'ComponentTreeSelectBaseHierarchy' } },
        // 平级结构
        { i18nKey: 'app.compMenu.treeSelectBaseLeveling', routerLink: { name: 'ComponentTreeSelectBaseLeveling' } },
        // 多选
        { i18nKey: 'app.compMenu.treeSelectBaseMultiple', routerLink: { name: 'ComponentTreeSelectBaseMultiple' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.treeSelectBaseIcon', routerLink: { name: 'ComponentTreeSelectBaseIcon' } },
        // 自定义字段
        { i18nKey: 'app.compMenu.treeSelectBaseOptionProps', routerLink: { name: 'ComponentTreeSelectBaseOptionProps' } },
        // 显示完整路径
        { i18nKey: 'app.compMenu.treeSelectBaseFullLabel', routerLink: { name: 'ComponentTreeSelectBaseFullLabel' } },
        // 自定义宽高
        { i18nKey: 'app.compMenu.treeSelectBasePopupWH', routerLink: { name: 'ComponentTreeSelectBasePopupWH' } },
        // 默认展开
        { i18nKey: 'app.compMenu.treeSelectBaseExpandAll', routerLink: { name: 'ComponentTreeSelectBaseExpandAll' } },
        // 选中子节点
        { i18nKey: 'app.compMenu.treeSelectBaseTrigger', routerLink: { name: 'ComponentTreeSelectBaseTrigger' } },
        // 空状态
        { i18nKey: 'app.compMenu.treeSelectBaseEmpty', routerLink: { name: 'ComponentTreeSelectBaseEmpty' } }
      ]
    },
    {
      // 单选框
      i18nKey: 'app.compMenu.treeSelectRadio',
      children: [
        // 显示单选框
        { i18nKey: 'app.compMenu.treeSelectRadioBase', routerLink: { name: 'ComponentTreeSelectRadioBase' } },
        // 是否禁用
        { i18nKey: 'app.compMenu.treeSelectRadioCheckMethod', routerLink: { name: 'ComponentTreeSelectRadioCheckMethod' } },
        // 是否显示
        { i18nKey: 'app.compMenu.treeSelectRadioVisibleMethod', routerLink: { name: 'ComponentTreeSelectRadioVisibleMethod' } },
        // 选中子节点
        { i18nKey: 'app.compMenu.treeSelectRadioTrigger', routerLink: { name: 'ComponentTreeSelectRadioTrigger' } }
      ]
    },
    {
      // 复选框
      i18nKey: 'app.compMenu.treeSelectCheckbox',
      children: [
        // 显示复选框
        { i18nKey: 'app.compMenu.treeSelectCheckboxBase', routerLink: { name: 'ComponentTreeSelectCheckboxBase' } },
        // 节点不关联
        { i18nKey: 'app.compMenu.treeSelectCheckboxCheckStrictly', routerLink: { name: 'ComponentTreeSelectCheckboxCheckStrictly' } },
        // 是否禁用
        { i18nKey: 'app.compMenu.treeSelectCheckboxCheckMethod', routerLink: { name: 'ComponentTreeSelectCheckboxCheckMethod' } },
        // 是否显示
        { i18nKey: 'app.compMenu.treeSelectCheckboxVisibleMethod', routerLink: { name: 'ComponentTreeSelectCheckboxVisibleMethod' } },
        // 选中子节点
        { i18nKey: 'app.compMenu.treeSelectCheckboxTrigger', routerLink: { name: 'ComponentTreeSelectCheckboxTrigger' } },
        // 自定义节点字体颜色
        { i18nKey: 'app.compMenu.treeSelectCheckboxColor', routerLink: { name: 'ComponentTreeSelectCheckboxColor' } },
        // 最大可选数量
        { i18nKey: 'app.compMenu.treeSelectCheckboxMax', routerLink: { name: 'ComponentTreeSelectCheckboxMax' } }
      ]
    },
    {
      // 连接线
      i18nKey: 'app.compMenu.treeSelectConnectionLine',
      children: [
        // 连接线
        { i18nKey: 'app.compMenu.treeSelectLineShowLine', routerLink: { name: 'ComponentTreeSelectLineShowLine' } },
        // 线样式类型
        { i18nKey: 'app.compMenu.treeSelectLineType', routerLink: { name: 'ComponentTreeSelectLineType' } }
      ]
    },
    {
      // 本地搜索
      i18nKey: 'app.compMenu.treeSelectLocalSearch',
      children: [
        // 过滤节点
        { i18nKey: 'app.compMenu.treeSelectSearchFilterValue', routerLink: { name: 'ComponentTreeSelectSearchFilterValue' } },
        // 自定义过滤方法
        { i18nKey: 'app.compMenu.treeSelectSearchFilterMethod', routerLink: { name: 'ComponentTreeSelectSearchFilterMethod' } }
      ]
    },
    {
      // 远程搜索
      i18nKey: 'app.compMenu.treeSelectRemoteSearch',
      children: [
        // 自动加载
        { i18nKey: 'app.compMenu.treeSelectRemoteAutoLoad', routerLink: { name: 'ComponentTreeSelectRemoteAutoLoad' } }
      ]
    },
    {
      // 操作按钮
      i18nKey: 'app.compMenu.treeSelectOperBtn',
      children: [
        // 多选按钮
        { i18nKey: 'app.compMenu.treeSelectOperBtnChecked', routerLink: { name: 'ComponentTreeSelectOperBtnChecked' } },
        // 展开收起按钮
        { i18nKey: 'app.compMenu.treeSelectOperBtnAll', routerLink: { name: 'ComponentTreeSelectOperBtnAll' } }
      ]
    },
    {
      // 懒加载
      i18nKey: 'app.compMenu.treeSelectLazyLoad',
      children: [
        // 加载子节点
        { i18nKey: 'app.compMenu.treeSelectLazyBase', routerLink: { name: 'ComponentTreeSelectLazyBase' } },
        // 多选
        { i18nKey: 'app.compMenu.treeSelectLazyMultiple', routerLink: { name: 'ComponentTreeSelectLazyMultiple' } },
        // 处理回显
        { i18nKey: 'app.compMenu.treeSelectLazyLazyOptions', routerLink: { name: 'ComponentTreeSelectLazyLazyOptions' } }
      ]
    },
    // {
    //   title: '右键菜单',
    //   children: [
    //     { title: '配置菜单', routerLink: { name: 'ComponentTreeSelectMenuBasics' } },
    //     { title: '权限控制', routerLink: { name: 'ComponentTreeSelectMenuVisibleMethod' } }
    //   ]
    // },
    {
      // 虚拟滚动 - 海量数据
      i18nKey: 'app.compMenu.treeSelectVirtualScroll',
      children: [
        // 纵向虚拟滚动
        { i18nKey: 'app.compMenu.treeSelectScrollBasics', routerLink: { name: 'ComponentTreeSelectScrollBasics' } },
        // 可过滤
        { i18nKey: 'app.compMenu.treeSelectScrollFilter', routerLink: { name: 'ComponentTreeSelectScrollFilter' } }
      ]
    },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.treeSelectCustomSlotTemplate',
      children: [
        // 自定义头部模板
        { i18nKey: 'app.compMenu.treeSelectTemplateHeader', routerLink: { name: 'ComponentTreeSelectTemplateHeader' } },
        // 自定义尾部模板
        { i18nKey: 'app.compMenu.treeSelectTemplateFooter', routerLink: { name: 'ComponentTreeSelectTemplateFooter' } },
        // 自定义树节点标题模板
        { i18nKey: 'app.compMenu.treeSelectTemplateTreeTitle', routerLink: { name: 'ComponentTreeSelectTemplateTreeTitle' } },
        // 自定义树节点图标模板
        { i18nKey: 'app.compMenu.treeSelectTemplateTreeIcon', routerLink: { name: 'ComponentTreeSelectTemplateTreeIcon' } },
        // 自定义树节点右侧模板
        { i18nKey: 'app.compMenu.treeSelectTemplateTreeExtra', routerLink: { name: 'ComponentTreeSelectTemplateTreeExtra' } }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.compMenu.treeSelectFeatureExamples',
      children: [
        // 省市区
        { i18nKey: 'app.compMenu.treeSelectOtherRegion', routerLink: { name: 'ComponentTreeSelectOtherRegion' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.treeSelectPermissionCode', routerLink: { name: 'ComponentTreeSelectPermissionCode' } }
  ]
}
