import { NavVO } from '@/common/nav'

export const breadcrumbNavConfig: NavVO = {
  // Breadcrumb 面包屑
  i18nKey: 'app.compNames.breadcrumb',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'breadcrumb' } } },
    // 基础
    { i18nKey: 'app.compMenu.breadcrumb', routerLink: { name: 'ComponentBreadcrumb' } }
  ]
}
