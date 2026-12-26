import { NavVO } from '@/common/nav'

export const tipNavConfig: NavVO = {
  // Tip 提示
  i18nKey: 'app.compNames.tip',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tip' } } },
    // 基础
    { i18nKey: 'app.compMenu.tipBase', routerLink: { name: 'ComponentTipBase' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.tipStatus', routerLink: { name: 'ComponentTipStatus' } },
    // 图标
    { i18nKey: 'app.compMenu.tipIcon', routerLink: { name: 'ComponentTipIcon' } },
    // 带标题
    { i18nKey: 'app.compMenu.tipTitle', routerLink: { name: 'ComponentTipTitle' } },
    // 可关闭
    { i18nKey: 'app.compMenu.tipClose', routerLink: { name: 'ComponentTipClose' } }
  ]
}
