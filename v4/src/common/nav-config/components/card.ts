import { NavVO } from '@/common/nav'

export const cardNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayCardTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'card' } }, keywords: 'vxe-card' },
    { i18nKey: 'app.aside.menu.displayBase', routerLink: { name: 'ComponentCardBase' } },
    { i18nKey: 'app.aside.menu.displayWidth', routerLink: { name: 'ComponentCardWidth' } },
    { i18nKey: 'app.aside.menu.displayHeight', routerLink: { name: 'ComponentCardHeight' } },
    { i18nKey: 'app.aside.menu.displayLoading', routerLink: { name: 'ComponentCardLoading' } },
    { i18nKey: 'app.aside.menu.displayToggleBorder', routerLink: { name: 'ComponentCardBorder' } },
    { i18nKey: 'app.aside.menu.displayTogglePadding', routerLink: { name: 'ComponentCardPadding' } },
    { i18nKey: 'app.aside.menu.displayBorderShadow', routerLink: { name: 'ComponentCardShadow' } },
    { i18nKey: 'app.aside.menu.displayCustomTemplate', routerLink: { name: 'ComponentCardTemplate' } },
    { i18nKey: 'app.aside.menu.displayImplementRefresh', routerLink: { name: 'ComponentCardRefresh' } },
    {
      i18nKey: 'app.aside.menu.displayScrollbar',
      children: [
        {
          i18nKey: 'app.aside.menu.displayNativeScrollbar',
          children: [
            { i18nKey: 'app.aside.menu.displayUseScrollbar', routerLink: { name: 'ComponentCardScrollbarNativeScrollbar' } }
          ]
        },
        {
          i18nKey: 'app.aside.menu.displayVirtualScrollbar',
          children: [
            { i18nKey: 'app.aside.menu.displayUseScrollbar', routerLink: { name: 'ComponentCardScrollbarUseScrollbarScrollbar' } }
          ]
        }
      ]
    }
  ]
}
