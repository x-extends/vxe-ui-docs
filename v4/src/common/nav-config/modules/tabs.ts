import { NavVO } from '@/common/nav'

export const tabsNavConfig: NavVO = {
  // Tabs 页签
  i18nKey: 'app.compNames.tabs',
  children: [
    { title: 'Tabs API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tabs' } }, keywords: 'vxe-tabs' },
    { title: 'Tab Pane API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tab-pane' } }, keywords: 'vxe-tab-pane' },
    // 基础
    { i18nKey: 'app.compMenu.tabsBase', routerLink: { name: 'ComponentTabsBase' } },
    // 样式 - 卡片风格
    { i18nKey: 'app.compMenu.tabsCard', routerLink: { name: 'ComponentTabsCard' } },
    // 样式 - 边框背景
    { i18nKey: 'app.compMenu.tabsBorderCard', routerLink: { name: 'ComponentTabsBorderCard' } },
    // 样式 - 圆角边框背景
    { i18nKey: 'app.compMenu.tabsRoundCard', routerLink: { name: 'ComponentTabsRoundCard' } },
    // 设置高度
    { i18nKey: 'app.compMenu.tabsHeight', routerLink: { name: 'ComponentTabsHeight' } },
    // 配置式
    { i18nKey: 'app.compMenu.tabsOptions', routerLink: { name: 'ComponentTabsOptions' } },
    // 页签图标
    { i18nKey: 'app.compMenu.tabsIcon', routerLink: { name: 'ComponentTabsIcon' } },
    // 页签触发方式
    { i18nKey: 'app.compMenu.tabsRoundTrigger', routerLink: { name: 'ComponentTabsRoundTrigger' } },
    // 页签显示位置
    { i18nKey: 'app.compMenu.tabsRoundPosition', routerLink: { name: 'ComponentTabsRoundPosition' } },
    // 是否显示面板内容
    { i18nKey: 'app.compMenu.tabsRoundShowContent', routerLink: { name: 'ComponentTabsRoundShowContent' } },
    // 预加载页签
    { i18nKey: 'app.compMenu.tabsRoundPreload', routerLink: { name: 'ComponentTabsRoundPreload' } },
    // 禁用
    { i18nKey: 'app.compMenu.tabsDisabled', routerLink: { name: 'ComponentTabsDisabled' } },
    // 页签超出可滚动
    { i18nKey: 'app.compMenu.tabsOver', routerLink: { name: 'ComponentTabsOver' } },
    // 拦截页签切换
    { i18nKey: 'app.compMenu.tabsBeforeChangeMethod', routerLink: { name: 'ComponentTabsBeforeChangeMethod' } },
    // 可关闭
    { i18nKey: 'app.compMenu.tabsCloseConfig', routerLink: { name: 'ComponentTabsCloseConfig' } },
    // 拦截页签关闭
    { i18nKey: 'app.compMenu.tabsBeforeClose', routerLink: { name: 'ComponentTabsBeforeClose' } },
    // 可刷新
    { i18nKey: 'app.compMenu.tabsRefreshConfig', routerLink: { name: 'ComponentTabsRefreshConfig' } },
    {
      // 滚动条
      i18nKey: 'app.compMenu.tabsScrollbar',
      children: [
        {
          // 原生滚动条
          i18nKey: 'app.compMenu.tabsNativeScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.tabsScrollbarNativeScrollbar', routerLink: { name: 'ComponentTabsScrollbarNativeScrollbar' } }
          ]
        },
        {
          // 虚拟滚动条
          i18nKey: 'app.compMenu.tabsVirtualScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.tabsScrollbarUseScrollbarScrollbar', routerLink: { name: 'ComponentTabsScrollbarUseScrollbarScrollbar' } }
          ]
        }
      ]
    },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.tabsCustomSlotTemplate',
      children: [
        // 自定义标题
        { i18nKey: 'app.compMenu.tabsTemplateTitle', routerLink: { name: 'ComponentTabsTemplateTitle' } },
        // 自定义标题前缀
        { i18nKey: 'app.compMenu.tabsTemplateTitlePrefix', routerLink: { name: 'ComponentTabsTemplateTitlePrefix' } },
        // 自定义标题后缀
        { i18nKey: 'app.compMenu.tabsTemplateTitleSuffix', routerLink: { name: 'ComponentTabsTemplateTitleSuffix' } },
        // 自定义页签前缀
        { i18nKey: 'app.compMenu.tabsTemplatePrefix', routerLink: { name: 'ComponentTabsTemplatePrefix' } },
        // 自定义页签后缀
        { i18nKey: 'app.compMenu.tabsTemplateSuffix', routerLink: { name: 'ComponentTabsTemplateSuffix' } },
        // 自定义面板头部模板
        { i18nKey: 'app.compMenu.tabsTemplateHeader', routerLink: { name: 'ComponentTabsTemplateHeader' } },
        // 自定义面板底部模板
        { i18nKey: 'app.compMenu.tabsTemplateFooter', routerLink: { name: 'ComponentTabsTemplateFooter' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.tabsPermissionCode', routerLink: { name: 'ComponentTabsPermissionCode' } }
  ]
}
