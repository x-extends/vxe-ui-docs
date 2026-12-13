import { NavVO } from '@/common/nav'

export const cascaderNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataCascaderTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'cascader' } } },
    {
      i18nKey: 'app.aside.menu.dataCascaderBase',
      children: [
        { i18nKey: 'app.aside.menu.dataCascaderSize', routerLink: { name: 'ComponentCascaderBaseSize' } },
        { i18nKey: 'app.aside.menu.dataCascaderHierarchy', routerLink: { name: 'ComponentCascaderBaseHierarchy' } },
        { i18nKey: 'app.aside.menu.dataCascaderLeveling', routerLink: { name: 'ComponentCascaderBaseLeveling' } },
        { i18nKey: 'app.aside.menu.dataCascaderMultiple', routerLink: { name: 'ComponentCascaderBaseMultiple' } },
        { i18nKey: 'app.aside.menu.dataCascaderCustomIcon', routerLink: { name: 'ComponentCascaderBaseIcon' } },
        { i18nKey: 'app.aside.menu.dataCascaderCustomField', routerLink: { name: 'ComponentCascaderBaseOptionProps' } },
        { i18nKey: 'app.aside.menu.dataCascaderFullLabel', routerLink: { name: 'ComponentCascaderBaseFullLabel' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataCascaderRadio',
      children: [
        { i18nKey: 'app.aside.menu.dataCascaderShowRadio', routerLink: { name: 'ComponentCascaderRadioBase' } },
        { i18nKey: 'app.aside.menu.dataCascaderSelectChildNode', routerLink: { name: 'ComponentCascaderRadioTrigger' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataCascaderCheckbox',
      children: [
        { i18nKey: 'app.aside.menu.dataCascaderShowCheckbox', routerLink: { name: 'ComponentCascaderCheckboxBase' } },
        { i18nKey: 'app.aside.menu.dataCascaderCheckStrictly', routerLink: { name: 'ComponentCascaderCheckboxCheckStrictly' } },
        { i18nKey: 'app.aside.menu.dataCascaderSelectChildNode', routerLink: { name: 'ComponentCascaderCheckboxTrigger' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataCascaderSearch',
      children: [
        { i18nKey: 'app.aside.menu.dataCascaderFilterValue', routerLink: { name: 'ComponentCascaderSearchFilterValue' } },
        { i18nKey: 'app.aside.menu.dataCascaderCustomFilterMethod', routerLink: { name: 'ComponentCascaderSearchFilterMethod' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataCascaderOperBtn',
      children: [
        { i18nKey: 'app.aside.menu.dataCascaderCloseButton', routerLink: { name: 'ComponentCascaderOperBtnClose' } },
        { i18nKey: 'app.aside.menu.dataCascaderCheckedButton', routerLink: { name: 'ComponentCascaderOperBtnChecked' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataCascaderFeatureExamples',
      children: [
        { i18nKey: 'app.aside.menu.dataCascaderRegion', routerLink: { name: 'ComponentCascaderOtherRegion' } }
      ]
    }
  ]
}
