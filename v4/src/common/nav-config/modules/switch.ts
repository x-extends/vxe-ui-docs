import { NavVO } from '@/common/nav'

export const switchNavConfig: NavVO = {
  // Switch 开关
  i18nKey: 'app.compNames.switch',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'switch' } } },
    // 基础
    { i18nKey: 'app.compMenu.switchBase', routerLink: { name: 'ComponentSwitchBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.switchSize', routerLink: { name: 'ComponentSwitchSize' } },
    // 禁用状态
    { i18nKey: 'app.compMenu.switchDisabled', routerLink: { name: 'ComponentSwitchDisabled' } },
    // 自定义显示值
    { i18nKey: 'app.compMenu.switchLabel', routerLink: { name: 'ComponentSwitchLabel' } },
    // 自定义实际值
    { i18nKey: 'app.compMenu.switchValue', routerLink: { name: 'ComponentSwitchValue' } },
    // 自定义图标
    { i18nKey: 'app.compMenu.switchIcon', routerLink: { name: 'ComponentSwitchIcon' } },
    // 权限码
    { i18nKey: 'app.compMenu.switchPermissionCode', routerLink: { name: 'ComponentSwitchPermissionCode' } }
  ]
}
