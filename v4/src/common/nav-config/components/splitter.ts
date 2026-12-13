import { NavVO } from '@/common/nav'

export const splitterNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displaySplitterTitle',
  children: [
    { title: 'Splitter API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'splitter' } }, keywords: 'vxe-splitter' },
    { title: 'Splitter Panel API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'splitter-panel' } }, keywords: 'vxe-splitter-panel' },
    {
      i18nKey: 'app.aside.menu.displayBase',
      children: [
        { i18nKey: 'app.aside.menu.displayBase', routerLink: { name: 'ComponentSplitterBasicsBase' } },
        { i18nKey: 'app.aside.menu.displayHeight', routerLink: { name: 'ComponentSplitterBasicsHeight' } },
        { i18nKey: 'app.aside.menu.displayBorder', routerLink: { name: 'ComponentSplitterBasicsBorder' } },
        { i18nKey: 'app.aside.menu.displayPadding', routerLink: { name: 'ComponentSplitterBasicsPadding' } },
        { i18nKey: 'app.aside.menu.displayVerticalLayout', routerLink: { name: 'ComponentSplitterBasicsVertical' } },
        { i18nKey: 'app.aside.menu.displayDragResizeWidth', routerLink: { name: 'ComponentSplitterBasicsResize' } },
        { i18nKey: 'app.aside.menu.displayCombinedLayout', routerLink: { name: 'ComponentSplitterBasicsLayout' } },
        { i18nKey: 'app.aside.menu.displayCollapsible', routerLink: { name: 'ComponentSplitterBasicsAction' } },
        { i18nKey: 'app.aside.menu.displayToggleCollapseButton', routerLink: { name: 'ComponentSplitterBasicsActionConfig' } },
        { i18nKey: 'app.aside.menu.displayModifyStyle', routerLink: { name: 'ComponentSplitterBasicsStyle' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.displayConfigDriven',
      children: [
        { i18nKey: 'app.aside.menu.displayBase', routerLink: { name: 'ComponentSplitterConfigBase' } },
        { i18nKey: 'app.aside.menu.displayHeight', routerLink: { name: 'ComponentSplitterConfigHeight' } },
        { i18nKey: 'app.aside.menu.displayBorder', routerLink: { name: 'ComponentSplitterConfigBorder' } },
        { i18nKey: 'app.aside.menu.displayPadding', routerLink: { name: 'ComponentSplitterConfigPadding' } },
        { i18nKey: 'app.aside.menu.displayVerticalLayout', routerLink: { name: 'ComponentSplitterConfigVertical' } },
        { i18nKey: 'app.aside.menu.displayDragResizeWidth', routerLink: { name: 'ComponentSplitterConfigResize' } },
        { i18nKey: 'app.aside.menu.displayCombinedLayout', routerLink: { name: 'ComponentSplitterConfigLayout' } },
        { i18nKey: 'app.aside.menu.displayCollapsible', routerLink: { name: 'ComponentSplitterConfigAction' } },
        { i18nKey: 'app.aside.menu.displayToggleCollapseButton', routerLink: { name: 'ComponentSplitterConfigActionConfig' } },
        { i18nKey: 'app.aside.menu.displayModifyStyle', routerLink: { name: 'ComponentSplitterConfigStyle' } }
      ]
    }
  ]
}
