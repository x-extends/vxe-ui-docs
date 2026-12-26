import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

import { globalRouteConfig } from './global'
import { cssVarRouteConfig } from './css-var'

import { datePickerRouteConfig } from './modules/date-picker'
import { dateRangePickerRouteConfig } from './modules/date-range-picker'
import { modalRouteConfig } from './modules/modal'
import { formRouteConfig } from './modules/form'
import { listRouteConfig } from './modules/list'
import { treeRouteConfig } from './modules/tree'
import { treeSelectRouteConfig } from './modules/tree-select'
import { uploadRouteConfig } from './modules/upload'
import { tableRouteConfig } from './modules/table'
import { gridRouteConfig } from './modules/grid'
import { ganttRouteConfig } from './modules/gantt'
import { formDesignRouteConfig } from './modules/form-design'
import { listDesignRouteConfig } from './modules/list-design'
import { timelineRouteConfig } from './modules/timeline'
import { stepsRouteConfig } from './modules/steps'
import { iconRouteConfig } from './modules/icon'
import { layoutRouteConfig } from './modules/layout'
import { backtopRouteConfig } from './modules/backtop'
import { rowRouteConfig } from './modules/row'
import { avatarRouteConfig } from './modules/avatar'
import { badgeRouteConfig } from './modules/badge'
import { breadcrumbRouteConfig } from './modules/breadcrumb'
import { menuRouteConfig } from './modules/menu'
import { imageRouteConfig } from './modules/image'
import { imageGroupRouteConfig } from './modules/image-group'
import { imagePreviewRouteConfig } from './modules/image-preview'
import { anchorRouteConfig } from './modules/anchor'
import { textRouteConfig } from './modules/text'
import { textEllipsisRouteConfig } from './modules/text-ellipsis'
import { linkRouteConfig } from './modules/link'
import { tagRouteConfig } from './modules/tag'
import { buttonRouteConfig } from './modules/button'
import { dividerRouteConfig } from './modules/divider'
import { segmentedRouteConfig } from './modules/segmented'
import { rateRouteConfig } from './modules/rate'
import { radioRouteConfig } from './modules/radio'
import { checkboxRouteConfig } from './modules/checkbox'
import { sliderRouteConfig } from './modules/slider'
import { splitterRouteConfig } from './modules/splitter'
import { inputRouteConfig } from './modules/input'
import { passwordInputRouteConfig } from './modules/password-input'
import { numberInputRouteConfig } from './modules/number-input'
import { textareaRouteConfig } from './modules/textarea'
import { colorPickerRouteConfig } from './modules/color-picker'
import { iconPickerRouteConfig } from './modules/icon-picker'
import { selectRouteConfig } from './modules/select'
import { cascaderRouteConfig } from './modules/cascader'
import { pagerRouteConfig } from './modules/pager'
import { emptyRouteConfig } from './modules/empty'
import { resultRouteConfig } from './modules/result'
import { noticeBarRouteConfig } from './modules/notice-bar'
import { tooltipRouteConfig } from './modules/tooltip'
import { switchRouteConfig } from './modules/switch'
import { pulldownRouteConfig } from './modules/pulldown'
import { collapseRouteConfig } from './modules/collapse'
import { tabsRouteConfig } from './modules/tabs'
import { scrollbarRouteConfig } from './modules/scrollbar'
import { drawerRouteConfig } from './modules/drawer'
import { loadingRouteConfig } from './modules/loading'
import { tipRouteConfig } from './modules/tip'
import { alertRouteConfig } from './modules/alert'
import { cardRouteConfig } from './modules/card'
import { carouselRouteConfig } from './modules/carousel'
import { spaceRouteConfig } from './modules/space'
import { calendarRouteConfig } from './modules/calendar'
import { printRouteConfig } from './modules/print'
import { watermarkRouteConfig } from './modules/watermark'
import { contextMenuRouteConfig } from './modules/context-menu'
import { countdownRouteConfig } from './modules/countdown'
import { progressRouteConfig } from './modules/progress'
import { tableSelectRouteConfig } from './modules/table-select'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

import StartUIInstall from '@/views/start/useUI/install/CodeExample.vue'
import StartTableInstall from '@/views/start/useTable/install/CodeExample.vue'
import StartDesignInstall from '@/views/start/useDesign/install/CodeExample.vue'
import StartGanttInstall from '@/views/start/useGantt/install/CodeExample.vue'
import FreeDonation from '@/views/start/FreeDonation.vue'
import JoinSponsor from '@/views/start/JoinSponsor.vue'
import EnterprisePreview from '@/views/start/EnterprisePreview.vue'

const routes: Array<RouteRecordRaw> = [
  { path: '/:pathMatch(.*)*', redirect: { name: 'StartUIInstall' } },
  { path: '/', redirect: { name: 'StartUIInstall' } },
  {
    path: '/start',
    component: PageLayout,
    children: [
      {
        path: 'useUI',
        component: RouteLayout,
        children: [
          { path: 'install', name: 'StartUIInstall', component: StartUIInstall },
          { path: 'useGlobal', name: 'StartUIUseGlobal', component: () => import('@/views/start/useUI/useGlobal/CodeExample.vue') },
          { path: 'useImport', name: 'StartUIUseImport', component: () => import('@/views/start/useUI/useImport/CodeExample.vue') },
          { path: 'cdn', name: 'StartUICDN', component: () => import('@/views/start/useUI/cdn/CodeExample.vue') }
        ]
      },
      {
        path: 'useTable',
        component: RouteLayout,
        children: [
          { path: 'install', name: 'StartTableInstall', component: StartTableInstall },
          { path: 'useGlobal', name: 'StartTableUseGlobal', component: () => import('@/views/start/useTable/useGlobal/CodeExample.vue') },
          { path: 'useImport', name: 'StartTableUseImport', component: () => import('@/views/start/useTable/useImport/CodeExample.vue') },
          { path: 'cdn', name: 'StartTableCDN', component: () => import('@/views/start/useTable/cdn/CodeExample.vue') },
          { path: 'singleCdn', name: 'StartTableSingleCDN', component: () => import('@/views/start/useTable/singleCdn/CodeExample.vue') }
        ]
      },
      {
        path: 'useDesign',
        component: RouteLayout,
        children: [
          { path: 'install', name: 'StartDesignInstall', component: StartDesignInstall },
          { path: 'useGlobal', name: 'StartDesignUseGlobal', component: () => import('@/views/start/useDesign/useGlobal/CodeExample.vue') },
          { path: 'useImport', name: 'StartDesignUseImport', component: () => import('@/views/start/useDesign/useImport/CodeExample.vue') },
          { path: 'cdn', name: 'StartDesignCDN', component: () => import('@/views/start/useDesign/cdn/CodeExample.vue') }
        ]
      },
      {
        path: 'useGantt',
        component: RouteLayout,
        children: [
          { path: 'install', name: 'StartGanttInstall', component: StartGanttInstall },
          { path: 'useGlobal', name: 'StartGanttUseGlobal', component: () => import('@/views/start/useGantt/useGlobal/CodeExample.vue') },
          { path: 'useImport', name: 'StartGanttUseImport', component: () => import('@/views/start/useGantt/useImport/CodeExample.vue') },
          { path: 'cdn', name: 'StartGanttCDN', component: () => import('@/views/start/useGantt/cdn/CodeExample.vue') }
        ]
      },
      { path: 'globalConfig', name: 'StartConfig', component: () => import('@/views/start/config/CodeExample.vue') },
      { path: 'icons', name: 'StartIcons', component: () => import('@/views/start/icon/CodeExample.vue') },
      { path: 'theme', name: 'StartTheme', component: () => import('@/views/start/theme/CodeExample.vue') },
      { path: 'i18n', name: 'StartI18n', component: () => import('@/views/start/i18n/CodeExample.vue') },
      { path: 'translate', name: 'StartTranslate', component: () => import('@/views/start/translate/CodeExample.vue') },
      { path: 'i18nCDN', name: 'StartI18nCDN', component: () => import('@/views/start/i18nCDN/CodeExample.vue') },
      { path: 'z-index', name: 'StartUseZIndex', component: () => import('@/views/start/z-index/CodeExample.vue') },
      { path: 'permission', name: 'StartPermission', component: () => import('@/views/start/permission/CodeExample.vue') },
      { path: 'skill', name: 'StartSkill', component: () => import('@/views/start/skill/CodeExample.vue') },
      { path: 'scrollbar', name: 'StartScrollbar', component: () => import('@/views/start/scrollbar/CodeExample.vue') },
      { path: 'freeDonation', name: 'FreeDonation', component: FreeDonation },
      { path: 'joinSponsor', name: 'JoinSponsor', component: JoinSponsor }
    ]
  },
  {
    path: '/enterprise',
    component: PageLayout,
    children: [
      { path: 'preview/:previewCode', name: 'EnterprisePreview', component: EnterprisePreview }
    ]
  },
  {
    path: '/tool',
    component: PageLayout,
    children: [
      { path: 'clipboard', name: 'ToolClipboard', component: () => import('@/views/tool/clipboard/CodeExample.vue') }
    ]
  },
  globalRouteConfig,
  cssVarRouteConfig,
  {
    path: '/component',
    component: PageLayout,
    children: [
      iconRouteConfig,
      layoutRouteConfig,
      backtopRouteConfig,
      rowRouteConfig,
      avatarRouteConfig,
      badgeRouteConfig,
      breadcrumbRouteConfig,
      menuRouteConfig,
      imageRouteConfig,
      imageGroupRouteConfig,
      imagePreviewRouteConfig,
      anchorRouteConfig,
      textRouteConfig,
      textEllipsisRouteConfig,
      linkRouteConfig,
      tagRouteConfig,
      buttonRouteConfig,
      dividerRouteConfig,
      segmentedRouteConfig,
      rateRouteConfig,
      radioRouteConfig,
      checkboxRouteConfig,
      sliderRouteConfig,
      splitterRouteConfig,
      inputRouteConfig,
      passwordInputRouteConfig,
      numberInputRouteConfig,
      textareaRouteConfig,
      colorPickerRouteConfig,
      iconPickerRouteConfig,
      datePickerRouteConfig,
      dateRangePickerRouteConfig,
      selectRouteConfig,
      cascaderRouteConfig,
      pagerRouteConfig,
      emptyRouteConfig,
      resultRouteConfig,
      noticeBarRouteConfig,
      modalRouteConfig,
      tooltipRouteConfig,
      switchRouteConfig,
      listRouteConfig,
      pulldownRouteConfig,
      collapseRouteConfig,
      tabsRouteConfig,
      scrollbarRouteConfig,
      timelineRouteConfig,
      drawerRouteConfig,
      loadingRouteConfig,
      tipRouteConfig,
      alertRouteConfig,
      cardRouteConfig,
      carouselRouteConfig,
      spaceRouteConfig,
      calendarRouteConfig,
      printRouteConfig,
      watermarkRouteConfig,
      contextMenuRouteConfig,
      stepsRouteConfig,
      countdownRouteConfig,
      progressRouteConfig,
      treeRouteConfig,
      treeSelectRouteConfig,
      tableSelectRouteConfig,
      formRouteConfig,
      uploadRouteConfig,
      formDesignRouteConfig,
      listDesignRouteConfig,
      tableRouteConfig,
      gridRouteConfig,
      ganttRouteConfig
    ]
  },
  {
    path: '/',
    component: PageLayout,
    children: [
      { path: ':name/api', name: 'DocsApi', component: () => import('@/views/api/DocsApi.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes
})

export default router
