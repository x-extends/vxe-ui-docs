import { NavVO } from '@/common/nav'

export const menuNavConfig: NavVO = {
  // Menu 菜单
  i18nKey: 'app.compNames.menu',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'menu' } } },
    // 基础
    { i18nKey: 'app.compMenu.menuBase', routerLink: { name: 'ComponentMenuBase' } },
    // 加载中
    { i18nKey: 'app.compMenu.menuLoading', routerLink: { name: 'ComponentMenuLoading' } },
    // 图标
    { i18nKey: 'app.compMenu.menuIcon', routerLink: { name: 'ComponentMenuIcon' } },
    // 手风琴效果
    { i18nKey: 'app.compMenu.menuAccordion', routerLink: { name: 'ComponentMenuAccordion' } },
    // 可折叠
    { i18nKey: 'app.compMenu.menuCollapsed', routerLink: { name: 'ComponentMenuCollapsed' } },
    // 链接模式
    { i18nKey: 'app.compMenu.menuLinkUrl', routerLink: { name: 'ComponentMenuLinkUrl' } },
    // 路由模式
    { i18nKey: 'app.compMenu.menuRouterLink', routerLink: { name: 'ComponentMenuRouterLink' } },
    // 权限码
    { i18nKey: 'app.compMenu.menuPermissionCode', routerLink: { name: 'ComponentMenuPermissionCode' } },
    {
      // 右键菜单
      i18nKey: 'app.compMenu.menuContextMenu',
      children: [
        // 配置菜单
        { i18nKey: 'app.compMenu.menuMenuBasics', routerLink: { name: 'ComponentMenuMenuBasics' } },
        // 前缀与后缀
        { i18nKey: 'app.compMenu.menuMenuIcon', routerLink: { name: 'ComponentMenuMenuIcon' } },
        // 是否禁用
        { i18nKey: 'app.compMenu.menuMenuDisabled', routerLink: { name: 'ComponentMenuMenuDisabled' } },
        // 是否显示
        { i18nKey: 'app.compMenu.menuMenuVisible', routerLink: { name: 'ComponentMenuMenuVisible' } },
        // 异步加载中
        { i18nKey: 'app.compMenu.menuMenuLoading', routerLink: { name: 'ComponentMenuMenuLoading' } },
        // 权限控制
        { i18nKey: 'app.compMenu.menuMenuVisibleMethod', routerLink: { name: 'ComponentMenuMenuVisibleMethod' } }
      ]
    },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.menuCustomSlotTemplate',
      children: [
        // 自定义菜单图标
        { i18nKey: 'app.compMenu.menuTemplateIcon', routerLink: { name: 'ComponentMenuTemplateIcon' } },
        // 自定义菜单标题
        { i18nKey: 'app.compMenu.menuTemplateTitle', routerLink: { name: 'ComponentMenuTemplateTitle' } },
        // 自定义菜单项
        { i18nKey: 'app.compMenu.menuTemplateOption', routerLink: { name: 'ComponentMenuTemplateOption' } }
      ]
    }
  ]
}
