import { NavVO } from '@/common/nav'

export const iconNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.iconTitle',
  icon: 'vxe-icon-star',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'icon' } }, keywords: 'vxe-icon' },
    { i18nKey: 'app.aside.menu.iconList', routerLink: { name: 'ComponentIconBase' } },
    { i18nKey: 'app.aside.menu.iconSize', routerLink: { name: 'ComponentIconSize' } },
    { i18nKey: 'app.aside.menu.iconEffect', routerLink: { name: 'ComponentIconAnimation' } },
    { i18nKey: 'app.aside.menu.iconStatusColor', routerLink: { name: 'ComponentIconStatus' } }
  ]
}
