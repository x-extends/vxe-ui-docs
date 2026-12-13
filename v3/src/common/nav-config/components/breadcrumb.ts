import { NavVO } from '@/common/nav'

export const breadcrumbNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.navigationBreadcrumbTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'breadcrumb' } } },
    { i18nKey: 'app.aside.menu.navigationBase', routerLink: { name: 'ComponentBreadcrumb' } }
  ]
}
