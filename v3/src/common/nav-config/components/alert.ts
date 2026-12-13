import { NavVO } from '@/common/nav'

export const alertNavConfig: NavVO = {
  // 警告提示
  i18nKey: 'app.aside.menu.alertTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'alert' } } },
    // 基础用法
    { i18nKey: 'app.aside.menu.feedbackAlertBase', routerLink: { name: 'ComponentAlertBase' } },
    // 图标
    { i18nKey: 'app.aside.menu.feedbackAlertIcon', routerLink: { name: 'ComponentAlertIcon' } },
    // 标题
    { i18nKey: 'app.aside.menu.feedbackAlertTitle', routerLink: { name: 'ComponentAlertTitle' } },
    // 可关闭
    { i18nKey: 'app.aside.menu.feedbackAlertClose', routerLink: { name: 'ComponentAlertClose' } }
  ]
}
