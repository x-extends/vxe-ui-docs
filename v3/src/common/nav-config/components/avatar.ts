import { NavVO } from '@/common/nav'

export const avatarNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayAvatarTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'avatar' } } },
    { i18nKey: 'app.aside.menu.displayBase', routerLink: { name: 'ComponentAvatarBase' } },
    { i18nKey: 'app.aside.menu.displaySize', routerLink: { name: 'ComponentAvatarSize' } },
    { i18nKey: 'app.aside.menu.displayIcon', routerLink: { name: 'ComponentAvatarIcon' } },
    { i18nKey: 'app.aside.menu.displayCircle', routerLink: { name: 'ComponentAvatarCircle' } },
    { i18nKey: 'app.aside.menu.displayStatusColor', routerLink: { name: 'ComponentAvatarStatus' } },
    { i18nKey: 'app.aside.menu.displayDot', routerLink: { name: 'ComponentAvatarDot' } },
    { i18nKey: 'app.aside.menu.displayBadgeCount', routerLink: { name: 'ComponentAvatarCount' } }
  ]
}
