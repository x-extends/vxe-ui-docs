import { NavVO } from '@/common/nav'

export const anchorNavConfig: NavVO = {
  // 锚点
  i18nKey: 'app.compNames.anchor',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'anchor' } } },
    // 基础
    { i18nKey: 'app.compMenu.anchorBase', routerLink: { name: 'ComponentAnchorBase' } },
    // 显示标记
    { i18nKey: 'app.compMenu.anchorShowMarker', routerLink: { name: 'ComponentAnchorShowMarker' } },
    // 事件监听
    { i18nKey: 'app.compMenu.anchorEvents', routerLink: { name: 'ComponentAnchorEvents' } },
    // 配置式
    { i18nKey: 'app.compMenu.anchorOptions', routerLink: { name: 'ComponentAnchorOptions' } }
  ]
}
