import { NavVO } from '@/common/nav'

export const scrollbarNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayScrollbarTitle',
  children: [
    { title: 'Scrollbar API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'scrollbar' } }, keywords: 'vxe-scrollbar' },
    { i18nKey: 'app.aside.menu.displayBase', routerLink: { name: 'ComponentScrollbarBase' } },
    { i18nKey: 'app.aside.menu.displayLoading', routerLink: { name: 'ComponentScrollbarLoading' } },
    { i18nKey: 'app.aside.menu.displayNativeScrollbar', routerLink: { name: 'ComponentScrollbarNative' } },
    { i18nKey: 'app.aside.menu.displayPadding', routerLink: { name: 'ComponentScrollbarPadding' } },
    { i18nKey: 'app.aside.menu.displayScrollbarWidth', routerLink: { name: 'ComponentScrollbarBarWidth' } },
    { i18nKey: 'app.aside.menu.displayDisableScrollbar', routerLink: { name: 'ComponentScrollbarScrollbar' } },
    { i18nKey: 'app.aside.menu.displayFloatingScrollbar', routerLink: { name: 'ComponentScrollbarFluentOverlay' } },
    { i18nKey: 'app.aside.menu.displayDisplayPosition', routerLink: { name: 'ComponentScrollbarPosition' } },
    { i18nKey: 'app.aside.menu.displayAutoHide', routerLink: { name: 'ComponentScrollbarAutoHide' } },
    { i18nKey: 'app.aside.menu.displayManualScroll', routerLink: { name: 'ComponentScrollbarScrollTo' } },
    { i18nKey: 'app.aside.menu.displayScrollEvent', routerLink: { name: 'ComponentScrollbarEvents' } },
    {
      i18nKey: 'app.aside.menu.displayInfiniteLoading',
      children: [
        { i18nKey: 'app.aside.menu.displayLoadRowsByThreshold', routerLink: { name: 'ComponentScrollbarLoadMoreBoundaryY' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.cssVar',
      children: [
        { i18nKey: 'app.aside.menu.displayScrollbarWidth', routerLink: { name: 'CssScrollBarWidth' } },
        { i18nKey: 'app.aside.menu.displayScrollbarBgColor', routerLink: { name: 'CssScrollBgColor' } }
      ]
    }
  ]
}
