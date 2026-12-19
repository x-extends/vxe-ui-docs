import { NavVO } from '@/common/nav'

export const splitterNavConfig: NavVO = {
  // Splitter 分割面板
  i18nKey: 'app.compNames.splitter',
  children: [
    { title: 'Splitter API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'splitter' } }, keywords: 'vxe-splitter' },
    { title: 'Splitter Panel API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'splitter-panel' } }, keywords: 'vxe-splitter-panel' },
    {
      // 基础
      i18nKey: 'app.compMenu.splitterBase',
      children: [
        // 基础
        { i18nKey: 'app.compMenu.splitterBasicsBase', routerLink: { name: 'ComponentSplitterBasicsBase' } },
        // 高度
        { i18nKey: 'app.compMenu.splitterBasicsHeight', routerLink: { name: 'ComponentSplitterBasicsHeight' } },
        // 边框
        { i18nKey: 'app.compMenu.splitterBasicsBorder', routerLink: { name: 'ComponentSplitterBasicsBorder' } },
        // 边距
        { i18nKey: 'app.compMenu.splitterBasicsPadding', routerLink: { name: 'ComponentSplitterBasicsPadding' } },
        // 纵向排版
        { i18nKey: 'app.compMenu.splitterBasicsVertical', routerLink: { name: 'ComponentSplitterBasicsVertical' } },
        // 拖拽调整宽度
        { i18nKey: 'app.compMenu.splitterBasicsResize', routerLink: { name: 'ComponentSplitterBasicsResize' } },
        // 组合布局
        { i18nKey: 'app.compMenu.splitterBasicsLayout', routerLink: { name: 'ComponentSplitterBasicsLayout' } },
        // 可折叠
        { i18nKey: 'app.compMenu.splitterBasicsAction', routerLink: { name: 'ComponentSplitterBasicsAction' } },
        // 显示隐藏折叠按钮
        { i18nKey: 'app.compMenu.splitterBasicsActionConfig', routerLink: { name: 'ComponentSplitterBasicsActionConfig' } },
        // 修改样式
        { i18nKey: 'app.compMenu.splitterBasicsStyle', routerLink: { name: 'ComponentSplitterBasicsStyle' } }
      ]
    },
    {
      // 配置式
      i18nKey: 'app.compMenu.splitterConfigDriven',
      children: [
        // 基础
        { i18nKey: 'app.compMenu.splitterConfigBase', routerLink: { name: 'ComponentSplitterConfigBase' } },
        // 高度
        { i18nKey: 'app.compMenu.splitterConfigHeight', routerLink: { name: 'ComponentSplitterConfigHeight' } },
        // 边框
        { i18nKey: 'app.compMenu.splitterConfigBorder', routerLink: { name: 'ComponentSplitterConfigBorder' } },
        // 边距
        { i18nKey: 'app.compMenu.splitterConfigPadding', routerLink: { name: 'ComponentSplitterConfigPadding' } },
        // 纵向排版
        { i18nKey: 'app.compMenu.splitterConfigVertical', routerLink: { name: 'ComponentSplitterConfigVertical' } },
        // 拖拽调整宽度
        { i18nKey: 'app.compMenu.splitterConfigResize', routerLink: { name: 'ComponentSplitterConfigResize' } },
        // 组合布局
        { i18nKey: 'app.compMenu.splitterConfigLayout', routerLink: { name: 'ComponentSplitterConfigLayout' } },
        // 可折叠
        { i18nKey: 'app.compMenu.splitterConfigAction', routerLink: { name: 'ComponentSplitterConfigAction' } },
        // 显示隐藏折叠按钮
        { i18nKey: 'app.compMenu.splitterConfigActionConfig', routerLink: { name: 'ComponentSplitterConfigActionConfig' } },
        // 修改样式
        { i18nKey: 'app.compMenu.splitterConfigStyle', routerLink: { name: 'ComponentSplitterConfigStyle' } }
      ]
    }
  ]
}
