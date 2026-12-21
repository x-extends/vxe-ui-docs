import { NavVO } from '@/common/nav'

export const breadcrumbNavConfig: NavVO = {
  // Breadcrumb 面包屑
  i18nKey: 'app.compNames.breadcrumb',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'breadcrumb' } } },
    // 基础
    { i18nKey: 'app.compMenu.breadcrumbBase', routerLink: { name: 'ComponentBreadcrumbBase' } },
    // 分隔符
    { i18nKey: 'app.compMenu.breadcrumbSeparator', routerLink: { name: 'ComponentBreadcrumbSeparator' } },
    // 事件监听
    { i18nKey: 'app.compMenu.breadcrumbEvents', routerLink: { name: 'ComponentBreadcrumbEvents' } },
    // 路由链接
    { i18nKey: 'app.compMenu.breadcrumbRouterLink', routerLink: { name: 'ComponentBreadcrumbRouterLink' } },
    // 自定义内容
    { i18nKey: 'app.compMenu.breadcrumbTemplateDefault', routerLink: { name: 'ComponentBreadcrumbTemplateDefault' } },
    // 配置式
    { i18nKey: 'app.compMenu.breadcrumbOptions', routerLink: { name: 'ComponentBreadcrumbOptions' } }
  ]
}
