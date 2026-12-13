import { NavVO } from '@/common/nav'

export const spaceNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displaySpaceTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'space' } }, keywords: 'vxe-space' },
    { i18nKey: 'app.aside.menu.displayBase', routerLink: { name: 'ComponentSpaceBase' } },
    { i18nKey: 'app.aside.menu.displaySize', routerLink: { name: 'ComponentSpaceSize' } },
    { i18nKey: 'app.aside.menu.displayWidth', routerLink: { name: 'ComponentSpaceWidth' } },
    { i18nKey: 'app.aside.menu.displayFillContainer', routerLink: { name: 'ComponentSpaceFill' } },
    { i18nKey: 'app.aside.menu.displayCustomGap', routerLink: { name: 'ComponentSpaceGap' } },
    { i18nKey: 'app.aside.menu.displayVerticalLayout', routerLink: { name: 'ComponentSpaceVertical' } },
    { i18nKey: 'app.aside.menu.displayAutoWrap', routerLink: { name: 'ComponentSpaceWrap' } },
    { i18nKey: 'app.aside.menu.displayAlign', routerLink: { name: 'ComponentSpaceAlign' } },
    { i18nKey: 'app.aside.menu.displayItemWidth', routerLink: { name: 'ComponentSpaceItemWidth' } },
    { i18nKey: 'app.aside.menu.displaySeparator', routerLink: { name: 'ComponentSpaceSeparator' } }
  ]
}
