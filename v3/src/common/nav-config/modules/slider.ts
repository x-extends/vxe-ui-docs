import { NavVO } from '@/common/nav'

export const sliderNavConfig: NavVO = {
  // Slider 滑块
  i18nKey: 'app.compNames.slider',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'slider' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.sliderSize', routerLink: { name: 'ComponentSliderSize' } },
    // 基础
    { i18nKey: 'app.compMenu.sliderBase', routerLink: { name: 'ComponentSliderBase' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.sliderStatus', routerLink: { name: 'ComponentSliderStatus' } },
    // 只读
    { i18nKey: 'app.compMenu.sliderReadonly', routerLink: { name: 'ComponentSliderReadonly' } },
    // 禁用
    { i18nKey: 'app.compMenu.sliderDisabled', routerLink: { name: 'ComponentSliderDisabled' } },
    // 范围滑动
    { i18nKey: 'app.compMenu.sliderRange', routerLink: { name: 'ComponentSliderRange' } },
    // 绑定值
    { i18nKey: 'app.compMenu.sliderValue', routerLink: { name: 'ComponentSliderValue' } },
    // 实时更新
    { i18nKey: 'app.compMenu.sliderImmediate', routerLink: { name: 'ComponentSliderImmediate' } },
    // 显示 Tooltip 提示
    { i18nKey: 'app.compMenu.sliderShowTip', routerLink: { name: 'ComponentSliderShowTip' } },
    // 刻度标记
    { i18nKey: 'app.compMenu.sliderMarks', routerLink: { name: 'ComponentSliderMarks' } },
    // 输入框
    { i18nKey: 'app.compMenu.sliderInput', routerLink: { name: 'ComponentSliderInput' } },
    // 自定义提示
    { i18nKey: 'app.compMenu.sliderFormatTooltip', routerLink: { name: 'ComponentSliderFormatTooltip' } },
    // 权限码
    { i18nKey: 'app.compMenu.sliderPermissionCode', routerLink: { name: 'ComponentSliderPermissionCode' } }
  ]
}
