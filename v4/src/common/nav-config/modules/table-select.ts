import { NavVO } from '@/common/nav'

export const tableSelectNavConfig: NavVO = {
  // TableSelect 下拉表格选择
  i18nKey: 'app.compNames.tableSelect',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'table-select' } } },
    {
      // 基础
      i18nKey: 'app.compMenu.tableSelectBase',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.tableSelectBaseSize', routerLink: { name: 'ComponentTableSelectBaseSize' } },
        // 列配置
        { i18nKey: 'app.compMenu.tableSelectBaseColumns', routerLink: { name: 'ComponentTableSelectBaseColumns' } },
        // 加载中
        { i18nKey: 'app.compMenu.tableSelectBaseLoading', routerLink: { name: 'ComponentTableSelectBaseLoading' } },
        // 边框
        { i18nKey: 'app.compMenu.tableSelectBaseBorder', routerLink: { name: 'ComponentTableSelectBaseBorder' } },
        // 可清除
        { i18nKey: 'app.compMenu.tableSelectBaseClearable', routerLink: { name: 'ComponentTableSelectBaseClearable' } },
        // 自定义字段
        { i18nKey: 'app.compMenu.tableSelectBaseOptionProps', routerLink: { name: 'ComponentTableSelectBaseOptionProps' } },
        // 点击行自动选中
        { i18nKey: 'app.compMenu.tableSelectBaseRadioTrigger', routerLink: { name: 'ComponentTableSelectBaseRadioTrigger' } },
        // 自定义宽高
        { i18nKey: 'app.compMenu.tableSelectBasePopupWH', routerLink: { name: 'ComponentTableSelectBasePopupWH' } },
        // 表尾数据
        { i18nKey: 'app.compMenu.tableSelectBaseFooter', routerLink: { name: 'ComponentTableSelectBaseFooter' } },
        // 空状态
        { i18nKey: 'app.compMenu.tableSelectBaseEmpty', routerLink: { name: 'ComponentTableSelectBaseEmpty' } }
      ]
    },
    {
      // 单选框
      i18nKey: 'app.compMenu.tableSelectRadio',
      children: [
        // 显示复选框
        { i18nKey: 'app.compMenu.tableSelectRadioBase', routerLink: { name: 'ComponentTableSelectRadioBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.tableSelectRadioClearable', routerLink: { name: 'ComponentTableSelectRadioClearable' } },
        // 点击行自动选中
        { i18nKey: 'app.compMenu.tableSelectRadioTrigger', routerLink: { name: 'ComponentTableSelectRadioTrigger' } }
      ]
    },
    {
      // 复选框
      i18nKey: 'app.compMenu.tableSelectCheckbox',
      children: [
        // 显示复选框
        { i18nKey: 'app.compMenu.tableSelectCheckboxBase', routerLink: { name: 'ComponentTableSelectCheckboxBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.tableSelectCheckboxClearable', routerLink: { name: 'ComponentTableSelectCheckboxClearable' } },
        // 点击行自动选中
        { i18nKey: 'app.compMenu.tableSelectCheckboxTrigger', routerLink: { name: 'ComponentTableSelectCheckboxTrigger' } },
        // 最大可选数量
        { i18nKey: 'app.compMenu.tableSelectCheckboxMax', routerLink: { name: 'ComponentTableSelectCheckboxMax' } }
      ]
    },
    {
      // 本地搜索
      i18nKey: 'app.compMenu.tableSelectLocalSearch',
      children: [
        // 过滤数据
        { i18nKey: 'app.compMenu.tableSelectSearchFilterable', routerLink: { name: 'ComponentTableSelectSearchFilterable' } },
        // 自定义过滤方法
        { i18nKey: 'app.compMenu.tableSelectSearchFilterMethod', routerLink: { name: 'ComponentTableSelectSearchFilterMethod' } },
        // 显示结果统计
        { i18nKey: 'app.compMenu.tableSelectSearchShowResultCount', routerLink: { name: 'ComponentTableSelectSearchShowResultCount' } }
      ]
    },
    {
      // 远程搜索
      i18nKey: 'app.compMenu.tableSelectRemoteSearch',
      children: [
        // 自动加载
        { i18nKey: 'app.compMenu.tableSelectRemoteAutoLoad', routerLink: { name: 'ComponentTableSelectRemoteAutoLoad' } }
      ]
    },
    {
      // 查询表单
      i18nKey: 'app.compMenu.tableSelectQueryForm',
      children: [
        // 查询表单
        { i18nKey: 'app.compMenu.tableSelectFormSearch', routerLink: { name: 'ComponentTableSelectFormSearch' } },
        // 折叠表单
        { i18nKey: 'app.compMenu.tableSelectFormCollapse', routerLink: { name: 'ComponentTableSelectFormCollapse' } }
      ]
    },
    {
      // 分页
      i18nKey: 'app.compMenu.tableSelectPager',
      children: [
        // 分页单选
        { i18nKey: 'app.compMenu.tableSelectPagerPage', routerLink: { name: 'ComponentTableSelectPagerPage' } },
        // 分页多选
        { i18nKey: 'app.compMenu.tableSelectPagerCheckbox', routerLink: { name: 'ComponentTableSelectPagerCheckbox' } }
      ]
    },
    {
      // 数据代理
      i18nKey: 'app.compMenu.tableSelectDataProxy',
      children: [
        // 查询接口
        { i18nKey: 'app.compMenu.tableSelectProxyQuery', routerLink: { name: 'ComponentTableSelectProxyQuery' } },
        // 分页查询接口
        { i18nKey: 'app.compMenu.tableSelectProxyPager', routerLink: { name: 'ComponentTableSelectProxyPager' } },
        // 集成表单查询
        { i18nKey: 'app.compMenu.tableSelectProxyForm', routerLink: { name: 'ComponentTableSelectProxyForm' } }
      ]
    },
    {
      // 虚拟滚动（大量数据选项）
      i18nKey: 'app.compMenu.tableSelectVirtualScroll',
      children: [
        // 纵向虚拟滚动
        { i18nKey: 'app.compMenu.tableSelectScrollVertical', routerLink: { name: 'ComponentTableSelectScrollVertical' } },
        // 横向虚拟滚动
        { i18nKey: 'app.compMenu.tableSelectScrollHorizontal', routerLink: { name: 'ComponentTableSelectScrollHorizontal' } },
        // 纵向和横向虚拟滚动
        { i18nKey: 'app.compMenu.tableSelectScrollHV', routerLink: { name: 'ComponentTableSelectScrollHV' } },
        // 使用分组表头
        { i18nKey: 'app.compMenu.tableSelectScrollGroup', routerLink: { name: 'ComponentTableSelectScrollGroup' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.tableSelectPermissionCode', routerLink: { name: 'ComponentTableSelectPermissionCode' } }
  ]
}
