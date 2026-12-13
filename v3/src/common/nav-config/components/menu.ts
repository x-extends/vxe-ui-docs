import { NavVO } from '@/common/nav'

export const menuNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.navigationMenuTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'menu' } } },
    { i18nKey: 'app.aside.menu.navigationBase', routerLink: { name: 'ComponentMenuBase' } },
    { i18nKey: 'app.aside.menu.navigationLoading', routerLink: { name: 'ComponentMenuLoading' } },
    { i18nKey: 'app.aside.menu.navigationIcon', routerLink: { name: 'ComponentMenuIcon' } },
    { i18nKey: 'app.aside.menu.navigationAccordion', routerLink: { name: 'ComponentMenuAccordion' } },
    { i18nKey: 'app.aside.menu.navigationCollapsible', routerLink: { name: 'ComponentMenuCollapsed' } },
    { i18nKey: 'app.aside.menu.navigationLinkMode', routerLink: { name: 'ComponentMenuLinkUrl' } },
    { i18nKey: 'app.aside.menu.navigationRouterMode', routerLink: { name: 'ComponentMenuRouterLink' } },
    { i18nKey: 'app.aside.menu.navigationPermissionCode', routerLink: { name: 'ComponentMenuPermissionCode' } },
    {
      i18nKey: 'app.aside.menu.navigationContextMenu',
      children: [
        { i18nKey: 'app.aside.menu.navigationConfigMenu', routerLink: { name: 'ComponentMenuMenuBasics' } },
        { i18nKey: 'app.aside.menu.navigationPrefixAndSuffix', routerLink: { name: 'ComponentMenuMenuIcon' } },
        { i18nKey: 'app.aside.menu.navigationIsDisabled', routerLink: { name: 'ComponentMenuMenuDisabled' } },
        { i18nKey: 'app.aside.menu.navigationIsVisible', routerLink: { name: 'ComponentMenuMenuVisible' } },
        { i18nKey: 'app.aside.menu.navigationAsyncLoading', routerLink: { name: 'ComponentMenuMenuLoading' } },
        { i18nKey: 'app.aside.menu.navigationPermissionControl', routerLink: { name: 'ComponentMenuMenuVisibleMethod' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.navigationCustomSlotTemplate',
      children: [
        { i18nKey: 'app.aside.menu.navigationCustomMenuIcon', routerLink: { name: 'ComponentMenuTemplateIcon' } },
        { i18nKey: 'app.aside.menu.navigationCustomMenuTitle', routerLink: { name: 'ComponentMenuTemplateTitle' } },
        { i18nKey: 'app.aside.menu.navigationCustomMenuItem', routerLink: { name: 'ComponentMenuTemplateOption' } }
      ]
    }
  ]
}
