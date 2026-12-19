import { NavVO, otherUrl } from '@/common/nav'

export const buttonNavConfig: NavVO = {
  // Button 按钮
  i18nKey: 'app.compNames.button',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'button' } }, keywords: 'vxe-button' },
    // 尺寸大小
    { i18nKey: 'app.compMenu.buttonSize', routerLink: { name: 'ComponentButtonSize' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.buttonStatus', routerLink: { name: 'ComponentButtonStatus' } },
    // 圆角
    { i18nKey: 'app.compMenu.buttonRound', routerLink: { name: 'ComponentButtonRound' } },
    // 圆形
    { i18nKey: 'app.compMenu.buttonCircle', routerLink: { name: 'ComponentButtonCircle' } },
    // 图标
    { i18nKey: 'app.compMenu.buttonIcon', routerLink: { name: 'ComponentButtonIcon' } },
    // 提示图标
    { i18nKey: 'app.compMenu.buttonTipIcon', routerLink: { name: 'ComponentButtonTipIcon' } },
    // 加载中
    { i18nKey: 'app.compMenu.buttonLoading', routerLink: { name: 'ComponentButtonLoading' } },
    // 路由模式
    { i18nKey: 'app.compMenu.buttonRouter', routerLink: { name: 'ComponentButtonRouter' } },
    // 按钮组
    { i18nKey: 'app.compMenu.buttonGroup', routerLink: { name: 'ComponentButtonGroup' } },
    // 排版方式
    { i18nKey: 'app.compMenu.buttonVertical', routerLink: { name: 'ComponentButtonVertical' } },
    // 对齐方式
    { i18nKey: 'app.compMenu.buttonAlign', routerLink: { name: 'ComponentButtonAlign' } },
    // 表单按钮
    { i18nKey: 'app.compMenu.buttonType', routerLink: { name: 'ComponentButtonType' } },
    {
      // 下拉按钮
      i18nKey: 'app.compMenu.buttonDropdownButton',
      children: [
        // 下拉按钮
        { i18nKey: 'app.compMenu.buttonDropdownOptions', routerLink: { name: 'ComponentButtonDropdownOptions' } },
        // 状态颜色
        { i18nKey: 'app.compMenu.buttonDropdownStatus', routerLink: { name: 'ComponentButtonDropdownStatus' } },
        // 触发方式
        { i18nKey: 'app.compMenu.buttonDropdownTrigger', routerLink: { name: 'ComponentButtonDropdownTrigger' } },
        // 提示图标
        { i18nKey: 'app.compMenu.buttonDropdownTipIcon', routerLink: { name: 'ComponentButtonDropdownTipIcon' } },
        // 固定方向
        { i18nKey: 'app.compMenu.buttonDropdownPlacement', routerLink: { name: 'ComponentButtonDropdownPlacement' } },
        // 下拉面板挂载 Body
        { i18nKey: 'app.compMenu.buttonDropdownTeleportTo', routerLink: { name: 'ComponentButtonDropdownTeleportTo' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.buttonDropdownTemplate', routerLink: { name: 'ComponentButtonDropdownTemplate' } },
        // 权限码
        { i18nKey: 'app.compMenu.buttonDropdownPermissionCode', routerLink: { name: 'ComponentButtonDropdownPermissionCode' } }
      ]
    },
    // 禁用
    { i18nKey: 'app.compMenu.buttonDisabled', routerLink: { name: 'ComponentButtonDisabled' } },
    // 使用右键菜单
    { i18nKey: 'app.compMenu.buttonMenu', routerLink: { name: 'ComponentButtonMenu' } },
    // 权限码
    { i18nKey: 'app.compMenu.buttonPermissionCode', routerLink: { name: 'ComponentButtonPermissionCode' } },
    // 其他
    { i18nKey: 'app.compMenu.buttonOther', routerLink: { name: 'ComponentButtonOther' } },
    {
      // 渲染器（高阶复用）
      i18nKey: 'app.compMenu.buttonGlobalRenderer',
      children: [
        { title: 'API', routerLink: { name: 'GlobalRendererButtonAPI' } },
        // 前缀图标
        { i18nKey: 'app.compMenu.globalRendererButtonPrefix', routerLink: { name: 'GlobalRendererButtonPrefix' } },
        // 后缀图标
        { i18nKey: 'app.compMenu.globalRendererButtonSuffix', routerLink: { name: 'GlobalRendererButtonSuffix' } }
      ]
    },
    // 使用第三方图标
    { i18nKey: 'app.compMenu.buttonUseThirdPartyIcon', isPlugin: true, linkUrl: `${otherUrl}#/other-iconfont/symbol/button/icon`, linkTarget: '_blank' }
  ]
}
