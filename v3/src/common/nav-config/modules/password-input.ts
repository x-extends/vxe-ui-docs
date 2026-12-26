import { NavVO } from '@/common/nav'

export const passwordInputNavConfig: NavVO = {
  // PasswordInput 密码输入
  i18nKey: 'app.compNames.passwordInput',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'password-input' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.passwordInputSize', routerLink: { name: 'ComponentPasswordInputSize' } },
    // 可清除
    { i18nKey: 'app.compMenu.passwordInputClearable', routerLink: { name: 'ComponentPasswordInputClearable' } },
    // 只读模式
    { i18nKey: 'app.compMenu.passwordInputReadonly', routerLink: { name: 'ComponentPasswordInputReadonly' } },
    // 不可编辑
    { i18nKey: 'app.compMenu.passwordInputEditable', routerLink: { name: 'ComponentPasswordInputEditable' } },
    // 禁用
    { i18nKey: 'app.compMenu.passwordInputDisabled', routerLink: { name: 'ComponentPasswordInputDisabled' } },
    // 宽度
    { i18nKey: 'app.compMenu.passwordInputWidth', routerLink: { name: 'ComponentPasswordInputWidth' } },
    // 图标
    { i18nKey: 'app.compMenu.passwordInputIcon', routerLink: { name: 'ComponentPasswordInputIcon' } },
    // 浮动文字
    { i18nKey: 'app.compMenu.passwordInputFloatContent', routerLink: { name: 'ComponentPasswordInputFloatContent' } },
    // 对齐方式
    { i18nKey: 'app.compMenu.passwordInputFloatAlign', routerLink: { name: 'ComponentPasswordInputFloatAlign' } },
    // { title: '显示 Tooltip 提示', routerLink: { name: 'ComponentPasswordInputShowTip' } },
    // 控制按钮
    { i18nKey: 'app.compMenu.passwordInputControls', routerLink: { name: 'ComponentPasswordInputControls' } },
    // 自定义模板
    { i18nKey: 'app.compMenu.passwordInputTemplate', routerLink: { name: 'ComponentPasswordInputTemplate' } },
    // 权限码
    { i18nKey: 'app.compMenu.passwordInputPermissionCode', routerLink: { name: 'ComponentPasswordInputPermissionCode' } }
  ]
}
