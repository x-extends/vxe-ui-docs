import { NavVO } from '@/common/nav'

export const anchorNavConfig: NavVO = {
  // Anchor 锚点
  i18nKey: 'app.compNames.anchor',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'anchor' } } },
    // 基础
    { i18nKey: 'app.compMenu.anchorBase', routerLink: { name: 'ComponentAnchorBase' } },
    // 配置式
    { i18nKey: 'app.compMenu.anchorOptions', routerLink: { name: 'ComponentAnchorOptions' } }
  ]
}
