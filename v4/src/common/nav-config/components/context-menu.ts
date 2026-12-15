import { NavVO } from '@/common/nav'

export const contextMenuNavConfig: NavVO = {
  // ContextMenu 右键菜单
  i18nKey: 'app.compNames.contextMenu',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'context-menu' } } },
    {
      // 全局调用
      i18nKey: 'app.compMenu.contextMenuGlobalInvoke',
      children: [
        // 右键菜单
        { i18nKey: 'app.compMenu.contextMenuGlobalContextMenu', routerLink: { name: 'ComponentContextMenuGlobalContextMenu' } }
      ]
    },
    // 菜单配置
    { i18nKey: 'app.compMenu.contextMenuBase', routerLink: { name: 'ComponentContextMenuBase' } },
    // 前缀与后缀
    { i18nKey: 'app.compMenu.contextMenuIcon', routerLink: { name: 'ComponentContextMenuIcon' } },
    // 是否禁用
    { i18nKey: 'app.compMenu.contextMenuDisabled', routerLink: { name: 'ComponentContextMenuDisabled' } },
    // 是否显示
    { i18nKey: 'app.compMenu.contextMenuVisible', routerLink: { name: 'ComponentContextMenuVisible' } },
    // 是否加载中
    { i18nKey: 'app.compMenu.contextMenuLoading', routerLink: { name: 'ComponentContextMenuLoading' } },
    // 权限码
    { i18nKey: 'app.compMenu.contextMenuPermissionCode', routerLink: { name: 'ComponentContextMenuPermissionCode' } },
    // 自定义样式
    { i18nKey: 'app.compMenu.contextMenuStyle', routerLink: { name: 'ComponentContextMenuStyle' } }
  ]
}
