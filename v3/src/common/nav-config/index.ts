import { NavVO, otherUrl } from '@/common/nav'

import { alertNavConfig } from './components/alert'
import { anchorNavConfig } from './components/anchor'
import { avatarNavConfig } from './components/avatar'
import { backtopNavConfig } from './components/backtop'
import { badgeNavConfig } from './components/badge'
import { breadcrumbNavConfig } from './components/breadcrumb'
import { buttonNavConfig } from './components/button'
import { calendarNavConfig } from './components/calendar'
import { cardNavConfig } from './components/card'
import { carouselNavConfig } from './components/carousel'
import { cascaderNavConfig } from './components/cascader'
import { checkboxNavConfig } from './components/checkbox'
import { collapseNavConfig } from './components/collapse'
import { colorPickerNavConfig } from './components/color-picker'
import { contextMenuNavConfig } from './components/context-menu'
import { countdownNavConfig } from './components/countdown'
import { datePickerNavConfig } from './components/date-picker'
import { dateRangePickerNavConfig } from './components/date-range-picker'
import { dividerNavConfig } from './components/divider'
import { drawerNavConfig } from './components/drawer'
import { emptyNavConfig } from './components/empty'
import { formNavConfig } from './components/form'
import { formDesignNavConfig } from './components/form-design'
import { iconNavConfig } from './components/icon'
import { iconPickerNavConfig } from './components/icon-picker'
import { imageNavConfig } from './components/image'
import { imageGroupNavConfig } from './components/image-group'
import { imagePreviewNavConfig } from './components/image-preview'
import { inputNavConfig } from './components/input'
import { layoutNavConfig } from './components/layout'
import { linkNavConfig } from './components/link'
import { listNavConfig } from './components/list'
import { listDesignNavConfig } from './components/list-design'
import { loadingNavConfig } from './components/loading'
import { menuNavConfig } from './components/menu'
import { modalNavConfig } from './components/modal'
import { noticeBarNavConfig } from './components/notice-bar'
import { numberInputNavConfig } from './components/number-input'
import { pagerNavConfig } from './components/pager'
import { passwordInputNavConfig } from './components/password-input'
import { printNavConfig } from './components/print'
import { pulldownNavConfig } from './components/pulldown'
import { radioNavConfig } from './components/radio'
import { rateNavConfig } from './components/rate'
import { resultNavConfig } from './components/result'
import { rowNavConfig } from './components/row'
import { scrollbarNavConfig } from './components/scrollbar'
import { segmentedNavConfig } from './components/segmented'
import { selectNavConfig } from './components/select'
import { splitterNavConfig } from './components/splitter'
import { spaceNavConfig } from './components/space'
import { sliderNavConfig } from './components/slider'
import { stepsNavConfig } from './components/steps'
import { switchNavConfig } from './components/switch'
import { tableNavConfig } from './components/table'
import { tableSelectNavConfig } from './components/table-select'
import { tabsNavConfig } from './components/tabs'
import { tagNavConfig } from './components/tag'
import { textEllipsisNavConfig } from './components/text-ellipsis'
import { textNavConfig } from './components/text'
import { textareaNavConfig } from './components/textarea'
import { timelineNavConfig } from './components/timeline'
import { tipNavConfig } from './components/tip'
import { tooltipNavConfig } from './components/tooltip'
import { treeNavConfig } from './components/tree'
import { treeSelectNavConfig } from './components/tree-select'
import { uploadNavConfig } from './components/upload'
import { watermarkNavConfig } from './components/watermark'
import { ganttNavConfig } from './components/gantt'

export const navConfigList: NavVO[] = [
  {
    i18nKey: 'app.aside.menu.guide',
    icon: 'vxe-icon-rich-text',
    isExpand: true,
    children: [
      {
        i18nKey: 'app.aside.menu.fullInsrall',
        isExpand: true,
        children: [
          { i18nKey: 'app.aside.menu.globalInstall', routerLink: { name: 'StartUIInstall' } },
          { i18nKey: 'app.aside.menu.lazyUseGlobal', routerLink: { name: 'StartUIUseGlobal' } },
          { i18nKey: 'app.aside.menu.lazyUseImport', routerLink: { name: 'StartUIUseImport' } },
          { i18nKey: 'app.aside.menu.useGlobalCDN', routerLink: { name: 'StartUICDN' } },
          { i18nKey: 'app.aside.menu.adminSystem', isTemplate: true, linkUrl: 'https://vxeui.com/admin-template/', linkTarget: '_blank' }
        ]
      },
      {
        i18nKey: 'app.aside.menu.useTableInsrall',
        children: [
          { i18nKey: 'app.aside.menu.globalInstall', routerLink: { name: 'StartTableInstall' } },
          { i18nKey: 'app.aside.menu.lazyUseGlobal', routerLink: { name: 'StartTableUseGlobal' } },
          { i18nKey: 'app.aside.menu.lazyUseImport', routerLink: { name: 'StartTableUseImport' } },
          { i18nKey: 'app.aside.menu.useGlobalCDN', routerLink: { name: 'StartTableCDN' } },
          { i18nKey: 'app.aside.menu.useTableSingleCDN', routerLink: { name: 'StartTableSingleCDN' } },
          { i18nKey: 'app.aside.menu.useThirdUI', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/grid/edit/el-input`, linkTarget: '_blank' }
        ]
      },
      {
        i18nKey: 'app.aside.menu.useGanttInsrall',
        children: [
          { i18nKey: 'app.aside.menu.globalInstall', routerLink: { name: 'StartGanttInstall' } },
          // { i18nKey: 'app.aside.menu.lazyUseGlobal', routerLink: { name: 'StartGanttUseGlobal' } },
          // { i18nKey: 'app.aside.menu.lazyUseImport', routerLink: { name: 'StartGanttUseImport' } },
          { i18nKey: 'app.aside.menu.useGlobalCDN', routerLink: { name: 'StartGanttCDN' } }
        ]
      },
      {
        i18nKey: 'app.aside.menu.useDesignInsrall',
        children: [
          { i18nKey: 'app.aside.menu.globalInstall', routerLink: { name: 'StartDesignInstall' } },
          // { i18nKey: 'app.aside.menu.lazyUseGlobal', routerLink: { name: 'StartDesignUseGlobal' } },
          // { i18nKey: 'app.aside.menu.lazyUseImport', routerLink: { name: 'StartDesignUseImport' } },
          { i18nKey: 'app.aside.menu.useGlobalCDN', routerLink: { name: 'StartDesignCDN' } },
          { i18nKey: 'app.aside.menu.useThirdUI', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/form-design/renderView`, linkTarget: '_blank' },
          { i18nKey: 'app.aside.menu.designSystem', isTemplate: true, linkUrl: 'https://vxeui.com/design-template/', linkTarget: '_blank' }
        ]
      },
      { i18nKey: 'app.aside.menu.globalConfig', routerLink: { name: 'StartConfig' } },
      { i18nKey: 'app.aside.menu.globalTheme', routerLink: { name: 'StartTheme' } },
      { i18nKey: 'app.aside.menu.globalIcon', routerLink: { name: 'StartIcons' } },
      { i18nKey: 'app.aside.menu.globalZIndex', routerLink: { name: 'StartUseZIndex' } },
      {
        i18nKey: 'app.aside.menu.i18n',
        children: [
          { i18nKey: 'app.aside.menu.configI18n', routerLink: { name: 'StartI18n' } },
          { i18nKey: 'app.aside.menu.configTranslate', routerLink: { name: 'StartTranslate' } },
          { i18nKey: 'app.aside.menu.configI18nCDN', routerLink: { name: 'StartI18nCDN' } }
        ]
      },
      { i18nKey: 'app.aside.menu.globalPermission', routerLink: { name: 'StartPermission' } },
      { i18nKey: 'app.aside.menu.globalScrollbar', routerLink: { name: 'StartScrollbar' } }
    ]
  },
  {
    i18nKey: 'app.aside.menu.tools',
    icon: 'vxe-icon-tools',
    children: [
      { i18nKey: 'app.aside.menu.clipboard', routerLink: { name: 'ToolClipboard' } },
      { i18nKey: 'app.aside.menu.functions', linkUrl: 'https://util.vxeui.com', linkTarget: '_blank' },
      {
        i18nKey: 'app.aside.menu.uploadUtils',
        children: [
          { i18nKey: 'app.aside.menu.toolsReadFile', routerLink: { name: 'ComponentUploadGlobalReadFile' } },
          { i18nKey: 'app.aside.menu.toolsDownloadFile', routerLink: { name: 'ComponentUploadGlobalSaveFile' } }
        ]
      },
      {
        i18nKey: 'app.aside.menu.ctxMenuUtils',
        children: [
          { i18nKey: 'app.aside.menu.toolsContextMenu', routerLink: { name: 'ComponentContextMenuGlobalContextMenu' } }
        ]
      },
      {
        i18nKey: 'app.aside.menu.loadingUtils',
        children: [
          { i18nKey: 'app.aside.menu.toolsLoading', routerLink: { name: 'ComponentLoadingGlobalLoading' } }
        ]
      },
      {
        i18nKey: 'app.aside.menu.tooltipUtils',
        children: [
          { i18nKey: 'app.aside.menu.toolsSingletonMode', routerLink: { name: 'ComponentTooltipGlobalTooltip' } }
        ]
      },
      {
        i18nKey: 'app.aside.menu.colorUtils',
        children: [
          { i18nKey: 'app.aside.menu.toolsFormatConversion', routerLink: { name: 'ComponentUploadGlobalColorType' } },
          { i18nKey: 'app.aside.menu.toolsParseToFormat', routerLink: { name: 'ComponentUploadGlobalColorParse' } },
          { i18nKey: 'app.aside.menu.toolsEffectProcessing', routerLink: { name: 'ComponentUploadGlobalColorEffect' } }
        ]
      },
      {
        i18nKey: 'app.aside.menu.printUtils',
        children: [
          { i18nKey: 'app.aside.menu.toolsPrint', routerLink: { name: 'ComponentPrintGlobalPrint' } }
        ]
      }
    ]
  },
  iconNavConfig,
  {
    i18nKey: 'app.aside.menu.baseTitle',
    icon: 'vxe-icon-layout',
    showCount: true,
    children: [
      layoutNavConfig,
      backtopNavConfig,
      rowNavConfig,
      textNavConfig,
      linkNavConfig,
      tagNavConfig,
      buttonNavConfig,
      dividerNavConfig,
      segmentedNavConfig
    ]
  },
  {
    i18nKey: 'app.aside.menu.displayTitle',
    icon: 'vxe-icon-row-col',
    showCount: true,
    children: [
      avatarNavConfig,
      badgeNavConfig,
      textEllipsisNavConfig,
      imageNavConfig,
      imageGroupNavConfig,
      imagePreviewNavConfig,
      calendarNavConfig,
      cardNavConfig,
      carouselNavConfig,
      spaceNavConfig,
      collapseNavConfig,
      splitterNavConfig,
      tabsNavConfig,
      scrollbarNavConfig,
      timelineNavConfig
    ]
  },
  {
    i18nKey: 'app.aside.menu.navigationTitle',
    icon: 'vxe-icon-menu',
    showCount: true,
    children: [
      breadcrumbNavConfig,
      menuNavConfig,
      anchorNavConfig,
      pagerNavConfig,
      contextMenuNavConfig,
      stepsNavConfig
    ]
  },
  {
    i18nKey: 'app.aside.menu.dataTitle',
    icon: 'vxe-icon-form',
    showCount: true,
    children: [
      formNavConfig,
      switchNavConfig,
      radioNavConfig,
      checkboxNavConfig,
      rateNavConfig,
      sliderNavConfig,
      inputNavConfig,
      textareaNavConfig,
      numberInputNavConfig,
      passwordInputNavConfig,
      colorPickerNavConfig,
      iconPickerNavConfig,
      datePickerNavConfig,
      dateRangePickerNavConfig,
      pulldownNavConfig,
      selectNavConfig,
      cascaderNavConfig,
      treeSelectNavConfig,
      tableSelectNavConfig,
      uploadNavConfig
    ]
  },
  listNavConfig,
  treeNavConfig,
  tableNavConfig,
  {
    // 反馈组件
    i18nKey: 'app.aside.menu.feedbackTitle',
    icon: 'vxe-icon-info-circle',
    showCount: true,
    children: [
      emptyNavConfig,
      resultNavConfig,
      noticeBarNavConfig,
      loadingNavConfig,
      tipNavConfig,
      alertNavConfig,
      drawerNavConfig,
      tooltipNavConfig
    ]
  },
  modalNavConfig,
  ganttNavConfig,
  {
    // Design 设计器
    i18nKey: 'app.aside.menu.designTitle',
    icon: 'vxe-icon-pc',
    showCount: true,
    keywords: 'vxe-design',
    children: [
      formDesignNavConfig,
      listDesignNavConfig
    ]
  },
  {
    i18nKey: 'app.aside.menu.otherTitle',
    icon: 'vxe-icon-more',
    showCount: true,
    children: [
      watermarkNavConfig,
      countdownNavConfig,
      printNavConfig
    ]
  },
  {
    title: 'API',
    icon: 'vxe-icon-doc-search',
    isExpand: true,
    showCount: true,
    children: []
  }
]
