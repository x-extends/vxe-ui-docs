import { NavVO } from '@/common/nav'

export const emptyNavConfig: NavVO = {
  // 空状态
  i18nKey: 'app.aside.menu.emptyTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'empty' } } },
    // 基础用法
    { i18nKey: 'app.aside.menu.feedbackEmptyBase', routerLink: { name: 'ComponentEmptyBase' } },
    // 图标
    { i18nKey: 'app.aside.menu.feedbackEmptyIcon', routerLink: { name: 'ComponentEmptyIcon' } },
    // 状态颜色
    { i18nKey: 'app.aside.menu.feedbackEmptyStatusColor', routerLink: { name: 'ComponentEmptyStatus' } },
    // 自定义图片地址
    { i18nKey: 'app.aside.menu.feedbackEmptyImageUrl', routerLink: { name: 'ComponentEmptyImageUrl' } }
  ]
}
