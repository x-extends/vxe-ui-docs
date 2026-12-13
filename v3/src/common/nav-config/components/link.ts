import { NavVO } from '@/common/nav'

export const linkNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.linkTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'link' } }, keywords: 'vxe-link' },
    { i18nKey: 'app.aside.menu.basicSize', routerLink: { name: 'ComponentLinkSize' } },
    { i18nKey: 'app.aside.menu.basicStatusColor', routerLink: { name: 'ComponentLinkStatus' } },
    { i18nKey: 'app.aside.menu.basicIcon', routerLink: { name: 'ComponentLinkIcon' } },
    { i18nKey: 'app.aside.menu.basicUnderline', routerLink: { name: 'ComponentLinkUnderline' } },
    { i18nKey: 'app.aside.menu.basicDisabled', routerLink: { name: 'ComponentLinkDisabled' } },
    { i18nKey: 'app.aside.menu.basicHref', routerLink: { name: 'ComponentLinkHref' } },
    { i18nKey: 'app.aside.menu.basicRouterMode', routerLink: { name: 'ComponentLinkRouter' } },
    { i18nKey: 'app.aside.menu.basicPermissionCode', routerLink: { name: 'ComponentLinkPermissionCode' } }
  ]
}
