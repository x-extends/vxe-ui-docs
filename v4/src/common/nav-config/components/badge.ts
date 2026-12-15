import { NavVO } from '@/common/nav'

export const badgeNavConfig: NavVO = {
  // Badge 微标
  i18nKey: 'app.compNames.badge',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'badge' } } },
    // 基础
    { i18nKey: 'app.compMenu.badgeBase', routerLink: { name: 'ComponentBadgeBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.badgerSize', routerLink: { name: 'ComponentBadgerSize' } },
    // 图标
    { i18nKey: 'app.compMenu.badgerIcon', routerLink: { name: 'ComponentBadgerIcon' } },
    // 小圆点
    { i18nKey: 'app.compMenu.badgerDot', routerLink: { name: 'ComponentBadgerDot' } }
  ]
}
