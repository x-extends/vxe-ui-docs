import { NavVO } from '@/common/nav'

export const badgeNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayBadgeTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'badge' } } },
    { i18nKey: 'app.aside.menu.displayBase', routerLink: { name: 'ComponentBadgeBase' } },
    { i18nKey: 'app.aside.menu.displaySize', routerLink: { name: 'ComponentBadgerSize' } },
    { i18nKey: 'app.aside.menu.displayIcon', routerLink: { name: 'ComponentBadgerIcon' } },
    { i18nKey: 'app.aside.menu.displayDot', routerLink: { name: 'ComponentBadgerDot' } }
  ]
}
