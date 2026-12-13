import { NavVO } from '@/common/nav'

export const tipNavConfig: NavVO = {
  // 提示
  i18nKey: 'app.aside.menu.tipTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tip' } } },
    // 基础用法
    { i18nKey: 'app.aside.menu.feedbackTipBase', routerLink: { name: 'ComponentTipBase' } },
    // 图标
    { i18nKey: 'app.aside.menu.feedbackTipIcon', routerLink: { name: 'ComponentTipIcon' } },
    // 标题
    { i18nKey: 'app.aside.menu.feedbackTipTitle', routerLink: { name: 'ComponentTipTitle' } }
  ]
}
