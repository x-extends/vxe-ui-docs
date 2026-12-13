import { NavVO } from '@/common/nav'

export const selectNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataSelectTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'select' } } },
    {
      i18nKey: 'app.aside.menu.dataSelectBase',
      children: [
        { i18nKey: 'app.aside.menu.dataSelectSize', routerLink: { name: 'ComponentSelectBaseSize' } },
        { i18nKey: 'app.aside.menu.dataSelectClearable', routerLink: { name: 'ComponentSelectBaseClearable' } },
        { i18nKey: 'app.aside.menu.dataSelectDisabled', routerLink: { name: 'ComponentSelectBaseDisabled' } },
        { i18nKey: 'app.aside.menu.dataSelectCustomIcon', routerLink: { name: 'ComponentSelectBaseIcon' } },
        { i18nKey: 'app.aside.menu.dataSelectRadio', routerLink: { name: 'ComponentSelectBaseRadio' } },
        { i18nKey: 'app.aside.menu.dataSelectLoading', routerLink: { name: 'ComponentSelectBaseLoading' } },
        { i18nKey: 'app.aside.menu.dataSelectFilterable', routerLink: { name: 'ComponentSelectBaseFilterable' } },
        { i18nKey: 'app.aside.menu.dataSelectRemote', routerLink: { name: 'ComponentSelectBaseRemote' } },
        { i18nKey: 'app.aside.menu.dataSelectGroup', routerLink: { name: 'ComponentSelectBaseGroup' } },
        { i18nKey: 'app.aside.menu.dataSelectEmptyValue', routerLink: { name: 'ComponentSelectBaseEmptyValue' } },
        { i18nKey: 'app.aside.menu.dataSelectDefaultValue', routerLink: { name: 'ComponentSelectBaseDefaultValue' } },
        { i18nKey: 'app.aside.menu.dataSelectMultiple', routerLink: { name: 'ComponentSelectBaseMultiple' } },
        { i18nKey: 'app.aside.menu.dataSelectCheckbox', routerLink: { name: 'ComponentSelectBaseCheckbox' } },
        { i18nKey: 'app.aside.menu.dataSelectMax', routerLink: { name: 'ComponentSelectBaseMax' } },
        { i18nKey: 'app.aside.menu.dataSelectPopupWH', routerLink: { name: 'ComponentSelectBasePopupWH' } },
        { i18nKey: 'app.aside.menu.dataSelectAllowCreate', routerLink: { name: 'ComponentSelectBaseAllowCreate' } },
        { i18nKey: 'app.aside.menu.dataSelectOperBtn', routerLink: { name: 'ComponentSelectBaseOperBtn' } },
        { i18nKey: 'app.aside.menu.dataSelectTrigger', routerLink: { name: 'ComponentSelectBaseTrigger' } },
        { i18nKey: 'app.aside.menu.dataSelectTemplate', routerLink: { name: 'ComponentSelectBaseTemplate' } },
        { i18nKey: 'app.aside.menu.dataSelectScroll', routerLink: { name: 'ComponentSelectBaseScroll' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataSelectConfig',
      children: [
        { i18nKey: 'app.aside.menu.dataSelectClearable', routerLink: { name: 'ComponentSelectConfigClearable' } },
        { i18nKey: 'app.aside.menu.dataSelectDisabled', routerLink: { name: 'ComponentSelectConfigDisabled' } },
        { i18nKey: 'app.aside.menu.dataSelectWidth', routerLink: { name: 'ComponentSelectConfigWidth' } },
        { i18nKey: 'app.aside.menu.dataSelectRadio', routerLink: { name: 'ComponentSelectConfigRadio' } },
        { i18nKey: 'app.aside.menu.dataSelectLoading', routerLink: { name: 'ComponentSelectConfigLoading' } },
        { i18nKey: 'app.aside.menu.dataSelectShowBadge', routerLink: { name: 'ComponentSelectConfigBadge' } },
        { i18nKey: 'app.aside.menu.dataSelectFilterable', routerLink: { name: 'ComponentSelectConfigFilterable' } },
        { i18nKey: 'app.aside.menu.dataSelectRemote', routerLink: { name: 'ComponentSelectConfigRemote' } },
        { i18nKey: 'app.aside.menu.dataSelectGroup', routerLink: { name: 'ComponentSelectConfigGroup' } },
        { i18nKey: 'app.aside.menu.dataSelectEmptyValue', routerLink: { name: 'ComponentSelectConfigEmptyValue' } },
        { i18nKey: 'app.aside.menu.dataSelectDefaultValue', routerLink: { name: 'ComponentSelectConfigDefaultValue' } },
        { i18nKey: 'app.aside.menu.dataSelectMultiple', routerLink: { name: 'ComponentSelectConfigMultiple' } },
        { i18nKey: 'app.aside.menu.dataSelectCheckbox', routerLink: { name: 'ComponentSelectConfigCheckbox' } },
        { i18nKey: 'app.aside.menu.dataSelectMax', routerLink: { name: 'ComponentSelectConfigMax' } },
        { i18nKey: 'app.aside.menu.dataSelectPopupWH', routerLink: { name: 'ComponentSelectConfigPopupWH' } },
        { i18nKey: 'app.aside.menu.dataSelectAllowCreate', routerLink: { name: 'ComponentSelectConfigAllowCreate' } },
        { i18nKey: 'app.aside.menu.dataSelectOperBtn', routerLink: { name: 'ComponentSelectConfigOperBtn' } },
        { i18nKey: 'app.aside.menu.dataSelectTrigger', routerLink: { name: 'ComponentSelectConfigTrigger' } },
        { i18nKey: 'app.aside.menu.dataSelectTemplate', routerLink: { name: 'ComponentSelectConfigTemplate' } },
        { i18nKey: 'app.aside.menu.dataSelectScroll', routerLink: { name: 'ComponentSelectConfigScroll' } },
        { i18nKey: 'app.aside.menu.dataSelectUserSelect', routerLink: { name: 'ComponentSelectConfigUserSelect' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.displayScrollbar',
      children: [
        {
          i18nKey: 'app.aside.menu.displayNativeScrollbar',
          children: [
            { i18nKey: 'app.aside.menu.displayUseScrollbar', routerLink: { name: 'ComponentSelectScrollbarNativeScrollbar' } }
          ]
        },
        {
          i18nKey: 'app.aside.menu.displayVirtualScrollbar',
          children: [
            { i18nKey: 'app.aside.menu.displayUseScrollbar', routerLink: { name: 'ComponentSelectScrollbarUseScrollbarScrollbar' } }
          ]
        }
      ]
    }
  ]
}
