import { NavVO } from '@/common/nav'

export const emptyNavConfig: NavVO = {
  // Empty 空状态
  i18nKey: 'app.compNames.empty',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'empty' } } },
    // 基础
    { i18nKey: 'app.compMenu.emptyBase', routerLink: { name: 'ComponentEmptyBase' } },
    // 自定义图标
    { i18nKey: 'app.compMenu.emptyIcon', routerLink: { name: 'ComponentEmptyIcon' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.emptyStatus', routerLink: { name: 'ComponentEmptyStatus' } },
    // 自定义图片
    { i18nKey: 'app.compMenu.emptyImageUrl', routerLink: { name: 'ComponentEmptyImageUrl' } }
  ]
}
