import { NavVO } from '@/common/nav'

export const radioNavConfig: NavVO = {
  // Radio 单选框
  i18nKey: 'app.compNames.radio',
  children: [
    { title: 'Radio API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'radio' } } },
    { title: 'Radio Button API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'radio-button' } } },
    { title: 'Radio Group API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'radio-group' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.radioSize', routerLink: { name: 'ComponentRadioSize' } },
    // 自定义值
    { i18nKey: 'app.compMenu.radioValue', routerLink: { name: 'ComponentRadioValue' } },
    // 禁用状态
    { i18nKey: 'app.compMenu.radioDisabled', routerLink: { name: 'ComponentRadioDisabled' } },
    // 允许取消
    { i18nKey: 'app.compMenu.radioStrict', routerLink: { name: 'ComponentRadioStrict' } },
    // 单选组
    { i18nKey: 'app.compMenu.radioGroup', routerLink: { name: 'ComponentRadioGroup' } },
    // 垂直布局
    { i18nKey: 'app.compMenu.radioVertical', routerLink: { name: 'ComponentRadioVertical' } },
    // 单选按钮
    { i18nKey: 'app.compMenu.radioButton', routerLink: { name: 'ComponentRadioButton' } },
    // 按钮状态颜色
    { i18nKey: 'app.compMenu.radioButtonStatus', routerLink: { name: 'ComponentRadioButtonStatus' } },
    // 按钮禁用
    { i18nKey: 'app.compMenu.radioButtonDisabled', routerLink: { name: 'ComponentRadioButtonDisabled' } },
    // 按钮图标
    { i18nKey: 'app.compMenu.radioButtonIcon', routerLink: { name: 'ComponentRadioButtonIcon' } },
    // 配置式选项
    { i18nKey: 'app.compMenu.radioOptions', routerLink: { name: 'ComponentRadioOptions' } },
    // 默认值
    { i18nKey: 'app.compMenu.radioDefaultValue', routerLink: { name: 'ComponentRadioDefaultValue' } },
    // 自定义插槽模板
    { i18nKey: 'app.compMenu.radioTemplate', routerLink: { name: 'ComponentRadioTemplate' } },
    // 权限码
    { i18nKey: 'app.compMenu.radioPermissionCode', routerLink: { name: 'ComponentRadioPermissionCode' } }
  ]
}
