import { NavVO } from '@/common/nav'

export const colorPickerNavConfig: NavVO = {
  // ColorPicker 颜色选择
  i18nKey: 'app.compNames.colorPicker',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'color-picker' } } },
    {
      // 全局调用
      i18nKey: 'app.compMenu.colorPickerGlobalInvoke',
      children: [
        // 类型转换
        { i18nKey: 'app.compMenu.uploadGlobalColorType', routerLink: { name: 'ComponentUploadGlobalColorType' } },
        // 解析格式
        { i18nKey: 'app.compMenu.uploadGlobalColorParse', routerLink: { name: 'ComponentUploadGlobalColorParse' } },
        // 效果处理
        { i18nKey: 'app.compMenu.uploadGlobalColorEffect', routerLink: { name: 'ComponentUploadGlobalColorEffect' } }
      ]
    },
    // 尺寸大小
    { i18nKey: 'app.compMenu.colorPickerSize', routerLink: { name: 'ComponentColorPickerSize' } },
    // 可清除
    { i18nKey: 'app.compMenu.colorPickerClearable', routerLink: { name: 'ComponentColorPickerClearable' } },
    // 默认面板颜色
    { i18nKey: 'app.compMenu.colorPickerDefaultColor', routerLink: { name: 'ComponentColorPickerDefaultColor' } },
    // 自定义快捷颜色
    { i18nKey: 'app.compMenu.colorPickerColors', routerLink: { name: 'ComponentColorPickerColors' } },
    // RGB 类型
    { i18nKey: 'app.compMenu.colorPickerRgb', routerLink: { name: 'ComponentColorPickerRgb' } },
    // HEX 类型
    { i18nKey: 'app.compMenu.colorPickerHex', routerLink: { name: 'ComponentColorPickerHex' } },
    // 显示取色器
    { i18nKey: 'app.compMenu.colorPickerShowEyeDropper', routerLink: { name: 'ComponentColorPickerShowEyeDropper' } },
    // 权限码
    { i18nKey: 'app.compMenu.colorPickerPermissionCode', routerLink: { name: 'ComponentColorPickerPermissionCode' } }
  ]
}
