import { NavVO } from '@/common/nav'

export const anchorNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.navigationAnchorTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'anchor' } } },
    { i18nKey: 'app.aside.menu.navigationCustomContainer', routerLink: { name: 'ComponentAnchor' } }
  ]
}
