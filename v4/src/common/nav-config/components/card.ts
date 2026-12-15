import { NavVO } from '@/common/nav'

export const cardNavConfig: NavVO = {
  // Card 卡片
  i18nKey: 'app.compNames.card',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'card' } }, keywords: 'vxe-card' },
    // 基础
    { i18nKey: 'app.compMenu.cardBase', routerLink: { name: 'ComponentCardBase' } },
    // 宽度
    { i18nKey: 'app.compMenu.cardWidth', routerLink: { name: 'ComponentCardWidth' } },
    // 高度
    { i18nKey: 'app.compMenu.cardHeight', routerLink: { name: 'ComponentCardHeight' } },
    // 加载中
    { i18nKey: 'app.compMenu.cardLoading', routerLink: { name: 'ComponentCardLoading' } },
    // 显示/隐藏边框
    { i18nKey: 'app.compMenu.cardBorder', routerLink: { name: 'ComponentCardBorder' } },
    // 显示/隐藏边距
    { i18nKey: 'app.compMenu.cardPadding', routerLink: { name: 'ComponentCardPadding' } },
    // 边框阴影
    { i18nKey: 'app.compMenu.cardShadow', routerLink: { name: 'ComponentCardShadow' } },
    // 自定义模板
    { i18nKey: 'app.compMenu.cardTemplate', routerLink: { name: 'ComponentCardTemplate' } },
    // 实现可刷新
    { i18nKey: 'app.compMenu.cardRefresh', routerLink: { name: 'ComponentCardRefresh' } },
    {
      // 滚动条
      i18nKey: 'app.compMenu.cardScrollbar',
      children: [
        {
          // 原生滚动条
          i18nKey: 'app.compMenu.cardNativeScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.cardScrollbarNativeScrollbar', routerLink: { name: 'ComponentCardScrollbarNativeScrollbar' } }
          ]
        },
        {
          // 虚拟滚动条
          i18nKey: 'app.compMenu.cardVirtualScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.cardScrollbarUseScrollbarScrollbar', routerLink: { name: 'ComponentCardScrollbarUseScrollbarScrollbar' } }
          ]
        }
      ]
    }
  ]
}
