import { NavVO, otherUrl } from '@/common/nav'

import { alertNavConfig } from './modules/alert'
import { anchorNavConfig } from './modules/anchor'
import { avatarNavConfig } from './modules/avatar'
import { backtopNavConfig } from './modules/backtop'
import { badgeNavConfig } from './modules/badge'
import { breadcrumbNavConfig } from './modules/breadcrumb'
import { buttonNavConfig } from './modules/button'
import { calendarNavConfig } from './modules/calendar'
import { cardNavConfig } from './modules/card'
import { carouselNavConfig } from './modules/carousel'
import { cascaderNavConfig } from './modules/cascader'
import { checkboxNavConfig } from './modules/checkbox'
import { collapseNavConfig } from './modules/collapse'
import { colorPickerNavConfig } from './modules/color-picker'
import { contextMenuNavConfig } from './modules/context-menu'
import { countdownNavConfig } from './modules/countdown'
import { datePickerNavConfig } from './modules/date-picker'
import { dateRangePickerNavConfig } from './modules/date-range-picker'
import { dividerNavConfig } from './modules/divider'
import { drawerNavConfig } from './modules/drawer'
import { emptyNavConfig } from './modules/empty'
import { formNavConfig } from './modules/form'
import { formDesignNavConfig } from './modules/form-design'
import { iconNavConfig } from './modules/icon'
import { iconPickerNavConfig } from './modules/icon-picker'
import { imageNavConfig } from './modules/image'
import { imageGroupNavConfig } from './modules/image-group'
import { imagePreviewNavConfig } from './modules/image-preview'
import { inputNavConfig } from './modules/input'
import { layoutNavConfig } from './modules/layout'
import { linkNavConfig } from './modules/link'
import { listNavConfig } from './modules/list'
import { listDesignNavConfig } from './modules/list-design'
import { loadingNavConfig } from './modules/loading'
import { menuNavConfig } from './modules/menu'
import { modalNavConfig } from './modules/modal'
import { noticeBarNavConfig } from './modules/notice-bar'
import { numberInputNavConfig } from './modules/number-input'
import { pagerNavConfig } from './modules/pager'
import { passwordInputNavConfig } from './modules/password-input'
import { printNavConfig } from './modules/print'
import { progressNavConfig } from './modules/progress'
import { pulldownNavConfig } from './modules/pulldown'
import { radioNavConfig } from './modules/radio'
import { rateNavConfig } from './modules/rate'
import { resultNavConfig } from './modules/result'
import { rowNavConfig } from './modules/row'
import { scrollbarNavConfig } from './modules/scrollbar'
import { segmentedNavConfig } from './modules/segmented'
import { selectNavConfig } from './modules/select'
import { splitterNavConfig } from './modules/splitter'
import { spaceNavConfig } from './modules/space'
import { sliderNavConfig } from './modules/slider'
import { stepsNavConfig } from './modules/steps'
import { switchNavConfig } from './modules/switch'
import { tableNavConfig } from './modules/table'
import { tableSelectNavConfig } from './modules/table-select'
import { tabsNavConfig } from './modules/tabs'
import { tagNavConfig } from './modules/tag'
import { textEllipsisNavConfig } from './modules/text-ellipsis'
import { textNavConfig } from './modules/text'
import { textareaNavConfig } from './modules/textarea'
import { timelineNavConfig } from './modules/timeline'
import { tipNavConfig } from './modules/tip'
import { tooltipNavConfig } from './modules/tooltip'
import { treeNavConfig } from './modules/tree'
import { treeSelectNavConfig } from './modules/tree-select'
import { uploadNavConfig } from './modules/upload'
import { watermarkNavConfig } from './modules/watermark'
import { ganttNavConfig } from './modules/gantt'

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
      { i18nKey: 'app.aside.menu.globalSkill', routerLink: { name: 'StartSkill' } },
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
      tooltipNavConfig,
      progressNavConfig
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
