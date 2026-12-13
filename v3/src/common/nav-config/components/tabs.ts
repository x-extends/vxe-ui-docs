import { NavVO } from '@/common/nav'

export const tabsNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayTabsTitle',
  children: [
    { title: 'Tabs API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tabs' } }, keywords: 'vxe-tabs' },
    { title: 'Tab Pane API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tab-pane' } }, keywords: 'vxe-tab-pane' },
    { i18nKey: 'app.aside.menu.displayBase', routerLink: { name: 'ComponentTabsBase' } },
    { i18nKey: 'app.aside.menu.displayCardStyle', routerLink: { name: 'ComponentTabsCard' } },
    { i18nKey: 'app.aside.menu.displayBorderBgStyle', routerLink: { name: 'ComponentTabsBorderCard' } },
    { i18nKey: 'app.aside.menu.displayRoundCardStyle', routerLink: { name: 'ComponentTabsRoundCard' } },
    { i18nKey: 'app.aside.menu.displaySetHeight', routerLink: { name: 'ComponentTabsHeight' } },
    { i18nKey: 'app.aside.menu.displayConfigDriven', routerLink: { name: 'ComponentTabsOptions' } },
    { i18nKey: 'app.aside.menu.displayTabIcon', routerLink: { name: 'ComponentTabsIcon' } },
    { i18nKey: 'app.aside.menu.displayTabTriggerMode', routerLink: { name: 'ComponentTabsRoundTrigger' } },
    { i18nKey: 'app.aside.menu.displayTabPosition', routerLink: { name: 'ComponentTabsRoundPosition' } },
    { i18nKey: 'app.aside.menu.displayShowPanelContent', routerLink: { name: 'ComponentTabsRoundShowContent' } },
    { i18nKey: 'app.aside.menu.displayPreloadTab', routerLink: { name: 'ComponentTabsRoundPreload' } },
    { i18nKey: 'app.aside.menu.displayTabOverflowScroll', routerLink: { name: 'ComponentTabsOver' } },
    { i18nKey: 'app.aside.menu.displayInterceptTabSwitch', routerLink: { name: 'ComponentTabsBeforeChangeMethod' } },
    { i18nKey: 'app.aside.menu.displayClosable', routerLink: { name: 'ComponentTabsCloseConfig' } },
    { i18nKey: 'app.aside.menu.displayInterceptTabClose', routerLink: { name: 'ComponentTabsBeforeClose' } },
    { i18nKey: 'app.aside.menu.displayRefreshable', routerLink: { name: 'ComponentTabsRefreshConfig' } },
    {
      i18nKey: 'app.aside.menu.displayScrollbar',
      children: [
        {
          i18nKey: 'app.aside.menu.displayNativeScrollbar',
          children: [
            { i18nKey: 'app.aside.menu.displayUseScrollbar', routerLink: { name: 'ComponentTabsScrollbarNativeScrollbar' } }
          ]
        },
        {
          i18nKey: 'app.aside.menu.displayVirtualScrollbar',
          children: [
            { i18nKey: 'app.aside.menu.displayUseScrollbar', routerLink: { name: 'ComponentTabsScrollbarUseScrollbarScrollbar' } }
          ]
        }
      ]
    },
    {
      i18nKey: 'app.aside.menu.displayCustomSlotTemplate',
      children: [
        { i18nKey: 'app.aside.menu.displayCustomTitle', routerLink: { name: 'ComponentTabsTemplateTitle' } },
        { i18nKey: 'app.aside.menu.displayCustomTitlePrefix', routerLink: { name: 'ComponentTabsTemplateTitlePrefix' } },
        { i18nKey: 'app.aside.menu.displayCustomTitleSuffix', routerLink: { name: 'ComponentTabsTemplateTitleSuffix' } },
        { i18nKey: 'app.aside.menu.displayCustomTabPrefix', routerLink: { name: 'ComponentTabsTemplatePrefix' } },
        { i18nKey: 'app.aside.menu.displayCustomTabSuffix', routerLink: { name: 'ComponentTabsTemplateSuffix' } },
        { i18nKey: 'app.aside.menu.displayCustomPanelHeaderTemplate', routerLink: { name: 'ComponentTabsTemplateHeader' } },
        { i18nKey: 'app.aside.menu.displayCustomPanelFooterTemplate', routerLink: { name: 'ComponentTabsTemplateFooter' } }
      ]
    },
    { i18nKey: 'app.aside.menu.displayPermissionCode', routerLink: { name: 'ComponentTabsPermissionCode' } }
  ]
}
