import { NavVO } from '@/common/nav'

export const alertNavConfig: NavVO = {
  // 警告提示
  i18nKey: 'app.compNames.alert',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'alert' } } },
    // 基础
    { i18nKey: 'app.compMenu.alertBase', routerLink: { name: 'ComponentAlertBase' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.alertStatus', routerLink: { name: 'ComponentAlertStatus' } },
    // 图标
    { i18nKey: 'app.compMenu.alertIcon', routerLink: { name: 'ComponentAlertIcon' } },
    // 标题
    { i18nKey: 'app.compMenu.alertTitle', routerLink: { name: 'ComponentAlertTitle' } },
    // 可关闭
    { i18nKey: 'app.compMenu.alertClose', routerLink: { name: 'ComponentAlertClose' } }
  ]
}
