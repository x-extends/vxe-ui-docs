import { NavVO } from '@/common/nav'

export const anchorNavConfig: NavVO = {
  // Anchor 锚点
  i18nKey: 'app.compNames.anchor',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'anchor' } } },
    // 自定义容器
    { i18nKey: 'app.compMenu.anchor', routerLink: { name: 'ComponentAnchor' } }
  ]
}
