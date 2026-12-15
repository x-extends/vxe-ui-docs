import { NavVO } from '@/common/nav'

export const scrollbarNavConfig: NavVO = {
  // Scrollbar 滚动条
  i18nKey: 'app.compNames.scrollbar',
  children: [
    { title: 'Scrollbar API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'scrollbar' } }, keywords: 'vxe-scrollbar' },
    // 基础
    { i18nKey: 'app.compMenu.scrollbarBase', routerLink: { name: 'ComponentScrollbarBase' } },
    // 加载中
    { i18nKey: 'app.compMenu.scrollbarLoading', routerLink: { name: 'ComponentScrollbarLoading' } },
    // 原生滚动条
    { i18nKey: 'app.compMenu.scrollbarNative', routerLink: { name: 'ComponentScrollbarNative' } },
    // 边距
    { i18nKey: 'app.compMenu.scrollbarPadding', routerLink: { name: 'ComponentScrollbarPadding' } },
    // 滚动条宽度
    { i18nKey: 'app.compMenu.scrollbarBarWidth', routerLink: { name: 'ComponentScrollbarBarWidth' } },
    // 禁用滚动条
    { i18nKey: 'app.compMenu.scrollbarScrollbar', routerLink: { name: 'ComponentScrollbarScrollbar' } },
    // 悬浮滚动条
    { i18nKey: 'app.compMenu.scrollbarFluentOverlay', routerLink: { name: 'ComponentScrollbarFluentOverlay' } },
    // 显示位置
    { i18nKey: 'app.compMenu.scrollbarPosition', routerLink: { name: 'ComponentScrollbarPosition' } },
    // 自动隐藏
    { i18nKey: 'app.compMenu.scrollbarAutoHide', routerLink: { name: 'ComponentScrollbarAutoHide' } },
    // 手动滚动
    { i18nKey: 'app.compMenu.scrollbarScrollTo', routerLink: { name: 'ComponentScrollbarScrollTo' } },
    // 滚动事件
    { i18nKey: 'app.compMenu.scrollbarEvents', routerLink: { name: 'ComponentScrollbarEvents' } },
    {
      // 无限加载
      i18nKey: 'app.compMenu.scrollbarInfiniteLoading',
      children: [
        // 指定阈值加载行
        { i18nKey: 'app.compMenu.scrollbarLoadMoreBoundaryY', routerLink: { name: 'ComponentScrollbarLoadMoreBoundaryY' } }
      ]
    },
    {
      // Css 变量
      i18nKey: 'app.compMenu.scrollbarVar',
      children: [
        // 滚动条宽度
        { i18nKey: 'app.compMenu.cssScrollBarWidth', routerLink: { name: 'CssScrollBarWidth' } },
        // 滚动条背景色
        { i18nKey: 'app.compMenu.cssScrollBgColor', routerLink: { name: 'CssScrollBgColor' } }
      ]
    }
  ]
}
