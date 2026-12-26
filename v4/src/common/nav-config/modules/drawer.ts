import { NavVO } from '@/common/nav'

export const drawerNavConfig: NavVO = {
  // Drawer 抽屉
  i18nKey: 'app.compNames.drawer',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'drawer' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.drawerSize', routerLink: { name: 'ComponentDrawerSize' } },
    // 自定义弹出方向
    { i18nKey: 'app.compMenu.drawerBase', routerLink: { name: 'ComponentDrawerBase' } },
    // 显示HTML标签
    { i18nKey: 'app.compMenu.drawerHtml', routerLink: { name: 'ComponentDrawerHtml' } },
    // 宽度与高度
    { i18nKey: 'app.compMenu.drawerWH', routerLink: { name: 'ComponentDrawerWH' } },
    // 边框
    { i18nKey: 'app.compMenu.drawerBorder', routerLink: { name: 'ComponentDrawerBorder' } },
    // 标题背景
    { i18nKey: 'app.compMenu.drawerTitleBg', routerLink: { name: 'ComponentDrawerTitleBg' } },
    // 设置内边距
    { i18nKey: 'app.compMenu.drawerPadding', routerLink: { name: 'ComponentDrawerPadding' } },
    // 加载中
    { i18nKey: 'app.compMenu.drawerLoading', routerLink: { name: 'ComponentDrawerLoading' } },
    // 预加载
    { i18nKey: 'app.compMenu.drawerPreload', routerLink: { name: 'ComponentDrawerPreload' } },
    // 点击遮罩层自动关闭
    { i18nKey: 'app.compMenu.drawerMaskClosable', routerLink: { name: 'ComponentDrawerMaskClosable' } },
    // 操作按钮
    { i18nKey: 'app.compMenu.drawerButton', routerLink: { name: 'ComponentDrawerButton' } },
    // 点击确认按钮不可关闭
    { i18nKey: 'app.compMenu.drawerConfirmClosable', routerLink: { name: 'ComponentDrawerConfirmClosable' } },
    // 点击取消按钮不可关闭
    { i18nKey: 'app.compMenu.drawerCancelClosable', routerLink: { name: 'ComponentDrawerCancelClosable' } },
    // 同时弹出多个抽屉
    { i18nKey: 'app.compMenu.drawerMultiple', routerLink: { name: 'ComponentDrawerMultiple' } },
    // 拖拽调整大小
    { i18nKey: 'app.compMenu.drawerResize', routerLink: { name: 'ComponentDrawerResize' } },
    // 按 Esc 键可关闭
    { i18nKey: 'app.compMenu.drawerEscClosable', routerLink: { name: 'ComponentDrawerEscClosable' } },
    // 拦截抽屉关闭
    { i18nKey: 'app.compMenu.drawerBeforeHide', routerLink: { name: 'ComponentDrawerBeforeHide' } },
    // 自定义模板
    { i18nKey: 'app.compMenu.drawerTemplateFooter', routerLink: { name: 'ComponentDrawerTemplateFooter' } },
    // 完整插槽模板
    { i18nKey: 'app.compMenu.drawerTemplateLayout', routerLink: { name: 'ComponentDrawerTemplateLayout' } },
    // 显示到挂载区域中
    { i18nKey: 'app.compMenu.drawerWithin', routerLink: { name: 'ComponentDrawerWithin' } },
    // 嵌入 iframe
    { i18nKey: 'app.compMenu.drawerIframe', routerLink: { name: 'ComponentDrawerIframe' } },
    {
      // 虚拟滚动条
      i18nKey: 'app.compMenu.drawerVirtualScrollbar',
      children: [
        // 使用滚动条
        { i18nKey: 'app.compMenu.drawerUseScrollbarScrollbar', routerLink: { name: 'ComponentDrawerUseScrollbarScrollbar' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.drawerPermissionCode', routerLink: { name: 'ComponentDrawerPermissionCode' } }
  ]
}
