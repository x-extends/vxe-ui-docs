import { NavVO, otherUrl } from '@/common/nav'

export const iconPickerNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataIconPickerTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'icon-picker' } } },
    {
      i18nKey: 'app.aside.menu.dataIconPickerBase',
      children: [
        { i18nKey: 'app.aside.menu.dataIconPickerSize', routerLink: { name: 'ComponentIconPickerBaseSize' } },
        { i18nKey: 'app.aside.menu.dataIconPickerClearable', routerLink: { name: 'ComponentIconPickerBaseClearable' } },
        { i18nKey: 'app.aside.menu.dataIconPickerReadonly', routerLink: { name: 'ComponentIconPickerBaseReadonly' } },
        { i18nKey: 'app.aside.menu.dataIconPickerDisabled', routerLink: { name: 'ComponentIconPickerBaseDisabled' } },
        { i18nKey: 'app.aside.menu.dataIconPickerBuiltinIcons', routerLink: { name: 'ComponentIconPickerBaseIcons' } },
        { i18nKey: 'app.aside.menu.dataIconPickerCustomIcon', routerLink: { name: 'ComponentIconPickerBaseCustomIcon' } },
        { i18nKey: 'app.aside.menu.dataIconPickerShowIconTitle', routerLink: { name: 'ComponentIconPickerBaseTitle' } },
        { i18nKey: 'app.aside.menu.dataIconPickerIconColor', routerLink: { name: 'ComponentIconPickerBaseColor' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataIconPickerSearchable',
      children: [
        { i18nKey: 'app.aside.menu.dataIconPickerSearchable', routerLink: { name: 'ComponentIconPickerSearchFilterable' } },
        { i18nKey: 'app.aside.menu.dataIconPickerCustomFilterMethod', routerLink: { name: 'ComponentIconPickerSearchFilterMethod' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataIconPickerPanelSettings',
      children: [
        { i18nKey: 'app.aside.menu.dataIconPickerPanelWH', routerLink: { name: 'ComponentIconPickerPopupWh' } },
        { i18nKey: 'app.aside.menu.dataIconPickerPanelChunkSize', routerLink: { name: 'ComponentIconPickerPopupChunkSize' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.iconPickerGlobalRenderer',
      children: [
        { title: 'API', routerLink: { name: 'GlobalRendererIconPickerAPI' } },
        { i18nKey: 'app.aside.menu.dataIconPickerOptionIcon', routerLink: { name: 'GlobalRendererIconPickerIcon' } }
      ]
    },
    { i18nKey: 'app.aside.menu.dataIconPickerUseThirdPartyIcon', isPlugin: true, linkUrl: `${otherUrl}#/other-iconfont/symbol/icon-picker/icons`, linkTarget: '_blank' }
  ]
}
