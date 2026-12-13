import { NavVO } from '@/common/nav'

export const contextMenuNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.navigationContextMenuTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'context-menu' } } },
    {
      i18nKey: 'app.aside.menu.navigationGlobalInvoke',
      children: [
        { i18nKey: 'app.aside.menu.navigationContextMenu', routerLink: { name: 'ComponentContextMenuGlobalContextMenu' } }
      ]
    },
    { i18nKey: 'app.aside.menu.navigationMenuConfig', routerLink: { name: 'ComponentContextMenuBase' } },
    { i18nKey: 'app.aside.menu.navigationPrefixAndSuffix', routerLink: { name: 'ComponentContextMenuIcon' } },
    { i18nKey: 'app.aside.menu.navigationIsDisabled', routerLink: { name: 'ComponentContextMenuDisabled' } },
    { i18nKey: 'app.aside.menu.navigationIsVisible', routerLink: { name: 'ComponentContextMenuVisible' } },
    { i18nKey: 'app.aside.menu.navigationIsLoading', routerLink: { name: 'ComponentContextMenuLoading' } },
    { i18nKey: 'app.aside.menu.basicPermissionCode', routerLink: { name: 'ComponentContextMenuPermissionCode' } },
    { i18nKey: 'app.aside.menu.navigationCustomStyle', routerLink: { name: 'ComponentContextMenuStyle' } }
  ]
}
