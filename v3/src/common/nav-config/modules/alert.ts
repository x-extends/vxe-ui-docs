import { NavVO } from '@/common/nav'

export const alertNavConfig: NavVO = {
  // 警告提示
  i18nKey: 'app.compNames.alert',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'alert' } } },
    // 基础
    { i18nKey: 'app.compMenu.alertBase', routerLink: { name: 'ComponentAlertBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.alertSize', routerLink: { name: 'ComponentAlertSize' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.alertStatus', routerLink: { name: 'ComponentAlertStatus' } },
    // 图标
    { i18nKey: 'app.compMenu.alertIcon', routerLink: { name: 'ComponentAlertIcon' } },
    // 标题
    { i18nKey: 'app.compMenu.alertTitle', routerLink: { name: 'ComponentAlertTitle' } },
    // 可关闭
    { i18nKey: 'app.compMenu.alertClose', routerLink: { name: 'ComponentAlertClose' } },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.alertCustomSlotTemplate',
      children: [
        // 标题插槽模板
        { i18nKey: 'app.compMenu.alertTemplateTitle', routerLink: { name: 'ComponentAlertTemplateTitle' } },
        // 内容插槽模板
        { i18nKey: 'app.compMenu.alertTemplateDefault', routerLink: { name: 'ComponentAlertTemplateDefault' } },
        // 图标插槽模板
        { i18nKey: 'app.compMenu.alertTemplateIcon', routerLink: { name: 'ComponentAlertTemplateIcon' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.alertPermissionCode', routerLink: { name: 'ComponentAlertPermissionCode' } }
  ]
}
