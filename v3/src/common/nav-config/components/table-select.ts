import { NavVO } from '@/common/nav'

export const tableSelectNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataTableSelectTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'table-select' } } },
    {
      i18nKey: 'app.aside.menu.dataTableSelectBase',
      children: [
        { i18nKey: 'app.aside.menu.dataTableSelectSize', routerLink: { name: 'ComponentTableSelectBaseSize' } },
        { i18nKey: 'app.aside.menu.dataTableSelectColumns', routerLink: { name: 'ComponentTableSelectBaseColumns' } },
        { i18nKey: 'app.aside.menu.dataTableSelectLoading', routerLink: { name: 'ComponentTableSelectBaseLoading' } },
        { i18nKey: 'app.aside.menu.dataTableSelectBorder', routerLink: { name: 'ComponentTableSelectBaseBorder' } },
        { i18nKey: 'app.aside.menu.dataTableSelectClearable', routerLink: { name: 'ComponentTableSelectBaseClearable' } },
        { i18nKey: 'app.aside.menu.dataTableSelectCustomField', routerLink: { name: 'ComponentTableSelectBaseOptionProps' } },
        { i18nKey: 'app.aside.menu.dataTableSelectClickRowSelect', routerLink: { name: 'ComponentTableSelectBaseRadioTrigger' } },
        { i18nKey: 'app.aside.menu.dataTableSelectPopupWH', routerLink: { name: 'ComponentTableSelectBasePopupWH' } },
        { i18nKey: 'app.aside.menu.dataTableSelectFooter', routerLink: { name: 'ComponentTableSelectBaseFooter' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataTableSelectRadio',
      children: [
        { i18nKey: 'app.aside.menu.dataTableSelectShowCheckbox', routerLink: { name: 'ComponentTableSelectRadioBase' } },
        { i18nKey: 'app.aside.menu.dataTableSelectClearable', routerLink: { name: 'ComponentTableSelectRadioClearable' } },
        { i18nKey: 'app.aside.menu.dataTableSelectClickRowSelect', routerLink: { name: 'ComponentTableSelectRadioTrigger' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataTableSelectCheckbox',
      children: [
        { i18nKey: 'app.aside.menu.dataTableSelectShowCheckbox', routerLink: { name: 'ComponentTableSelectCheckboxBase' } },
        { i18nKey: 'app.aside.menu.dataTableSelectClearable', routerLink: { name: 'ComponentTableSelectCheckboxClearable' } },
        { i18nKey: 'app.aside.menu.dataTableSelectClickRowSelect', routerLink: { name: 'ComponentTableSelectCheckboxTrigger' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataTableSelectLocalSearch',
      children: [
        { i18nKey: 'app.aside.menu.dataTableSelectFilterable', routerLink: { name: 'ComponentTableSelectSearchFilterable' } },
        { i18nKey: 'app.aside.menu.dataTableSelectCustomFilterMethod', routerLink: { name: 'ComponentTableSelectSearchFilterMethod' } },
        { i18nKey: 'app.aside.menu.dataTableSelectShowResultCount', routerLink: { name: 'ComponentTableSelectSearchShowResultCount' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataTableSelectRemoteSearch',
      children: [
        { i18nKey: 'app.aside.menu.dataTableSelectAutoLoad', routerLink: { name: 'ComponentTableSelectRemoteAutoLoad' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataTableSelectQueryForm',
      children: [
        { i18nKey: 'app.aside.menu.dataTableSelectQueryForm', routerLink: { name: 'ComponentTableSelectFormSearch' } },
        { i18nKey: 'app.aside.menu.dataTableSelectCollapseForm', routerLink: { name: 'ComponentTableSelectFormCollapse' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataTableSelectPager',
      children: [
        { i18nKey: 'app.aside.menu.dataTableSelectPagerSingle', routerLink: { name: 'ComponentTableSelectPagerPage' } },
        { i18nKey: 'app.aside.menu.dataTableSelectPagerMultiple', routerLink: { name: 'ComponentTableSelectPagerCheckbox' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataTableSelectDataProxy',
      children: [
        { i18nKey: 'app.aside.menu.dataTableSelectQueryApi', routerLink: { name: 'ComponentTableSelectProxyQuery' } },
        { i18nKey: 'app.aside.menu.dataTableSelectPagerQueryApi', routerLink: { name: 'ComponentTableSelectProxyPager' } },
        { i18nKey: 'app.aside.menu.dataTableSelectIntegratedFormQuery', routerLink: { name: 'ComponentTableSelectProxyForm' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataTableSelectVirtualScroll',
      children: [
        { i18nKey: 'app.aside.menu.dataTableSelectScrollVertical', routerLink: { name: 'ComponentTableSelectScrollVertical' } },
        { i18nKey: 'app.aside.menu.dataTableSelectScrollHorizontal', routerLink: { name: 'ComponentTableSelectScrollHorizontal' } },
        { i18nKey: 'app.aside.menu.dataTableSelectScrollHV', routerLink: { name: 'ComponentTableSelectScrollHV' } },
        { i18nKey: 'app.aside.menu.dataTableSelectScrollGroup', routerLink: { name: 'ComponentTableSelectScrollGroup' } }
      ]
    }
  ]
}
