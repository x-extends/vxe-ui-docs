import { NavVO } from '@/common/nav'

export const pulldownNavConfig: NavVO = {
  // Pulldown 下拉容器
  i18nKey: 'app.compNames.pulldown',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'pulldown' } }, keywords: 'vxe-pulldown' },
    // 基础
    { i18nKey: 'app.compMenu.pulldownBase', routerLink: { name: 'ComponentPulldownBase' } },
    // 配置列表
    { i18nKey: 'app.compMenu.pulldownOptions', routerLink: { name: 'ComponentPulldownOptions' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.pulldownSize', routerLink: { name: 'ComponentPulldownSize' } },
    // 禁用
    { i18nKey: 'app.compMenu.pulldownDisabled', routerLink: { name: 'ComponentPulldownDisabled' } },
    // 固定方向
    { i18nKey: 'app.compMenu.pulldownPlacement', routerLink: { name: 'ComponentPulldownPlacement' } },
    // 弹出面板配置
    { i18nKey: 'app.compMenu.pulldownPopupConfig', routerLink: { name: 'ComponentPulldownPopupConfig' } },
    // 元素挂载
    { i18nKey: 'app.compMenu.pulldownTransfer', routerLink: { name: 'ComponentPulldownTransfer' } },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.pulldownCustomSlotTemplate',
      children: [
        // 自定义头部插槽模板
        { i18nKey: 'app.compMenu.pulldownTemplateHeader', routerLink: { name: 'ComponentPulldownTemplateHeader' } },
        // 自定义尾部插槽模板
        { i18nKey: 'app.compMenu.pulldownTemplateFooter', routerLink: { name: 'ComponentPulldownTemplateFooter' } },
        // 自定义面板插槽模板
        { i18nKey: 'app.compMenu.pulldownTemplateDropdown', routerLink: { name: 'ComponentPulldownTemplateDropdown' } }
      ]
    },
    // 可搜索的下拉框
    { i18nKey: 'app.compMenu.pulldownSelect', routerLink: { name: 'ComponentPulldownSelect' } },
    // 实现人员选择
    { i18nKey: 'app.compMenu.pulldownSelectUser', routerLink: { name: 'ComponentPulldownSelectUser' } },
    // 实现下拉表格
    { i18nKey: 'app.compMenu.pulldownTable', routerLink: { name: 'ComponentPulldownTable' } },
    // 事件监听
    { i18nKey: 'app.compMenu.pulldownEvents', routerLink: { name: 'ComponentPulldownEvents' } },
    // 权限码
    { i18nKey: 'app.compMenu.pulldownPermissionCode', routerLink: { name: 'ComponentPulldownPermissionCode' } }
  ]
}
