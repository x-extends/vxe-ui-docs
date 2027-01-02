import { NavVO } from '@/common/nav'

import { pluginRenderChartNavConfig } from './modules/plugin-render-chart'
import { pluginRenderEchartsNavConfig } from './modules/plugin-render-echarts'
import { pluginShortcutKeyNavConfig } from './modules/plugin-shortcut-key'
import { pluginValidatorNavConfig } from './modules/plugin-validator'
import { pluginMenuNavConfig } from './modules/plugin-menu'
import { pluginExportXlsxNavConfig } from './modules/plugin-export-xlsx'
import { pluginExportPdfNavConfig } from './modules/plugin-export-pdf'
import { pluginRenderWangEditorNavConfig } from './modules/plugin-render-wangeditor'
import { pluginRenderElementNavConfig } from './modules/plugin-render-element'
import { pluginRenderAntdNavConfig } from './modules/plugin-render-antd'
import { pluginRenderIViewNavConfig } from './modules/plugin-render-iview'
import { pluginRenderNaiveNavConfig } from './modules/plugin-render-naive'
import { pluginRenderArcoNavConfig } from './modules/plugin-render-arco'
import { pluginRenderTDesignNavConfig } from './modules/plugin-render-tdesign'

export const navConfigList: NavVO[] = [
  pluginRenderChartNavConfig,
  pluginRenderEchartsNavConfig,
  pluginShortcutKeyNavConfig,
  pluginValidatorNavConfig,
  pluginMenuNavConfig,
  pluginExportXlsxNavConfig,
  pluginExportPdfNavConfig,
  pluginRenderWangEditorNavConfig,
  pluginRenderElementNavConfig,
  pluginRenderAntdNavConfig,
  pluginRenderIViewNavConfig,
  pluginRenderNaiveNavConfig,
  pluginRenderArcoNavConfig,
  pluginRenderTDesignNavConfig,
  {
    // 使用第三方 iconfont 图标
    i18nKey: 'app.otherNames.otherIconfont',
    isExpand: false,
    children: [
      {
        // Font class
        i18nKey: 'app.otherMenu.pluginFontClass',
        children: [
          // button
          { i18nKey: 'app.otherMenu.otherIconfontFontClassButtonIcon', routerLink: { name: 'OtherIconfontFontClassButtonIcon' } },
          // icon-picker
          { i18nKey: 'app.otherMenu.otherIconfontFontClassIconPickerIcons', routerLink: { name: 'OtherIconfontFontClassIconPickerIcons' } },
          // toolbar
          { i18nKey: 'app.otherMenu.otherIconfontFontClassToolbarIcon', routerLink: { name: 'OtherIconfontFontClassToolbarIcon' } }
        ]
      },
      {
        // Symbol
        i18nKey: 'app.otherMenu.pluginSymbol',
        children: [
          // button
          { i18nKey: 'app.otherMenu.otherIconfontSymbolButtonIcon', routerLink: { name: 'OtherIconfontSymbolButtonIcon' } },
          // icon-picker
          { i18nKey: 'app.otherMenu.otherIconfontSymbolIconPickerIcons', routerLink: { name: 'OtherIconfontSymbolIconPickerIcons' } }
        ]
      }
    ]
  },
  {
    title: 'API',
    isExpand: false,
    children: []
  }
]
