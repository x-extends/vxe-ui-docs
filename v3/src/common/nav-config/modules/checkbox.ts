import { NavVO } from '@/common/nav'

export const checkboxNavConfig: NavVO = {
  // Checkbox 复选框
  i18nKey: 'app.compNames.checkbox',
  children: [
    { title: 'Checkbox API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'checkbox' } } },
    { title: 'Checkbox Button API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'checkbox-button' } } },
    { title: 'Checkbox Group API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'checkbox-group' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.checkboxSize', routerLink: { name: 'ComponentCheckboxSize' } },
    // 半选状态
    { i18nKey: 'app.compMenu.checkboxIndeterminate', routerLink: { name: 'ComponentCheckboxIndeterminate' } },
    // 自定义值
    { i18nKey: 'app.compMenu.checkboxValue', routerLink: { name: 'ComponentCheckboxValue' } },
    // 禁用状态
    { i18nKey: 'app.compMenu.checkboxDisabled', routerLink: { name: 'ComponentCheckboxDisabled' } },
    // 复选组
    { i18nKey: 'app.compMenu.checkboxGroup', routerLink: { name: 'ComponentCheckboxGroup' } },
    // 垂直布局
    { i18nKey: 'app.compMenu.checkboxVertical', routerLink: { name: 'ComponentCheckboxVertical' } },
    // 复选按钮
    { i18nKey: 'app.compMenu.checkboxButton', routerLink: { name: 'ComponentCheckboxButton' } },
    // 按钮状态颜色
    { i18nKey: 'app.compMenu.checkboxButtonStatus', routerLink: { name: 'ComponentCheckboxButtonStatus' } },
    // 按钮禁用
    { i18nKey: 'app.compMenu.checkboxButtonDisabled', routerLink: { name: 'ComponentCheckboxButtonDisabled' } },
    // 按钮图标
    { i18nKey: 'app.compMenu.checkboxButtonIcon', routerLink: { name: 'ComponentCheckboxButtonIcon' } },
    // 限制最大数量
    { i18nKey: 'app.compMenu.checkboxMax', routerLink: { name: 'ComponentCheckboxMax' } },
    // 配置式选项
    { i18nKey: 'app.compMenu.checkboxOptions', routerLink: { name: 'ComponentCheckboxOptions' } },
    // 默认值
    { i18nKey: 'app.compMenu.checkboxDefaultValue', routerLink: { name: 'ComponentCheckboxDefaultValue' } },
    // 自定义插槽模板
    { i18nKey: 'app.compMenu.checkboxTemplate', routerLink: { name: 'ComponentCheckboxTemplate' } },
    // 权限码
    { i18nKey: 'app.compMenu.checkboxPermissionCode', routerLink: { name: 'ComponentCheckboxPermissionCode' } }
  ]
}
