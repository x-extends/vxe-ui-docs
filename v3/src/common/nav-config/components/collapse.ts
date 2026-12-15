import { NavVO } from '@/common/nav'

export const collapseNavConfig: NavVO = {
  // Collapse 折叠面板
  i18nKey: 'app.compNames.collapse',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'collapse' } }, keywords: 'vxe-collapse' },
    // 基础
    { i18nKey: 'app.compMenu.collapseBase', routerLink: { name: 'ComponentCollapseBase' } },
    // 绑定值
    { i18nKey: 'app.compMenu.collapseModel', routerLink: { name: 'ComponentCollapseModel' } },
    // 边距
    { i18nKey: 'app.compMenu.collapsePadding', routerLink: { name: 'ComponentCollapsePadding' } },
    // 边框
    { i18nKey: 'app.compMenu.collapseBorder', routerLink: { name: 'ComponentCollapseBorder' } },
    // 图标
    { i18nKey: 'app.compMenu.collapseIon', routerLink: { name: 'ComponentCollapseIon' } },
    // 预加载
    { i18nKey: 'app.compMenu.collapsePreload', routerLink: { name: 'ComponentCollapsePreload' } },
    // 配置式
    { i18nKey: 'app.compMenu.collapseOptions', routerLink: { name: 'ComponentCollapseOptions' } },
    // 自定义标题模板
    { i18nKey: 'app.compMenu.collapseTemplateTitle', routerLink: { name: 'ComponentCollapseTemplateTitle' } },
    // 自定义内容模板
    { i18nKey: 'app.compMenu.collapseTemplateDefault', routerLink: { name: 'ComponentCollapseTemplateDefault' } }
  ]
}
