import { NavVO } from '@/common/nav'

export const colorPickerNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataColorPickerTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'color-picker' } } },
    {
      i18nKey: 'app.aside.menu.dataColorPickerGlobalInvoke',
      children: [
        { i18nKey: 'app.aside.menu.dataColorPickerFormatConversion', routerLink: { name: 'ComponentUploadGlobalColorType' } },
        { i18nKey: 'app.aside.menu.dataColorPickerParseToFormat', routerLink: { name: 'ComponentUploadGlobalColorParse' } },
        { i18nKey: 'app.aside.menu.dataColorPickerEffectProcessing', routerLink: { name: 'ComponentUploadGlobalColorEffect' } }
      ]
    },
    { i18nKey: 'app.aside.menu.dataColorPickerSize', routerLink: { name: 'ComponentColorPickerSize' } },
    { i18nKey: 'app.aside.menu.dataColorPickerClearable', routerLink: { name: 'ComponentColorPickerClearable' } },
    { i18nKey: 'app.aside.menu.dataColorPickerDefaultColor', routerLink: { name: 'ComponentColorPickerDefaultColor' } },
    { i18nKey: 'app.aside.menu.dataColorPickerColors', routerLink: { name: 'ComponentColorPickerColors' } },
    { i18nKey: 'app.aside.menu.dataColorPickerRgb', routerLink: { name: 'ComponentColorPickerRgb' } },
    { i18nKey: 'app.aside.menu.dataColorPickerHex', routerLink: { name: 'ComponentColorPickerHex' } },
    { i18nKey: 'app.aside.menu.dataColorPickerEyeDropper', routerLink: { name: 'ComponentColorPickerShowEyeDropper' } }
  ]
}
