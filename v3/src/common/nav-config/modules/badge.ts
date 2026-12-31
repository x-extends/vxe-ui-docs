import { NavVO } from '@/common/nav'

export const badgeNavConfig: NavVO = {
  // Badge 微标
  i18nKey: 'app.compNames.badge',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'badge' } } },
    // 基础
    { i18nKey: 'app.compMenu.badgeBase', routerLink: { name: 'ComponentBadgeBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.badgeSize', routerLink: { name: 'ComponentBadgeSize' } },
    // 图标
    { i18nKey: 'app.compMenu.badgeIcon', routerLink: { name: 'ComponentBadgeIcon' } },
    // 小圆点
    { i18nKey: 'app.compMenu.badgeDot', routerLink: { name: 'ComponentBadgeDot' } },
    // 自定义文字
    { i18nKey: 'app.compMenu.badgeText', routerLink: { name: 'ComponentBadgeText' } },
    // 显示零值
    { i18nKey: 'app.compMenu.badgeShowZero', routerLink: { name: 'ComponentBadgeShowZero' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.badgeStatus', routerLink: { name: 'ComponentBadgeStatus' } },
    // 徽标位置
    { i18nKey: 'app.compMenu.badgePlacement', routerLink: { name: 'ComponentBadgePlacement' } },
    // 徽标偏移
    { i18nKey: 'app.compMenu.badgeOffset', routerLink: { name: 'ComponentBadgeOffset' } }
  ]
}
