import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

import { globalRouteConfig } from './global'
import { cssVarRouteConfig } from './css-var'

import { datePickerRouteConfig } from './components/date-picker'
import { dateRangePickerRouteConfig } from './components/date-range-picker'
import { modalRouteConfig } from './components/modal'
import { formRouteConfig } from './components/form'
import { listRouteConfig } from './components/list'
import { treeRouteConfig } from './components/tree'
import { treeSelectRouteConfig } from './components/tree-select'
import { uploadRouteConfig } from './components/upload'
import { tableRouteConfig } from './components/table'
import { gridRouteConfig } from './components/grid'
import { ganttRouteConfig } from './components/gantt'
import { formDesignRouteConfig } from './components/form-design'
import { listDesignRouteConfig } from './components/list-design'
import { timelineRouteConfig } from './components/timeline'
import { stepsRouteConfig } from './components/steps'
import { iconRouteConfig } from './components/icon'
import { layoutRouteConfig } from './components/layout'
import { backtopRouteConfig } from './components/backtop'
import { rowRouteConfig } from './components/row'
import { avatarRouteConfig } from './components/avatar'
import { badgeRouteConfig } from './components/badge'
import { breadcrumbRouteConfig } from './components/breadcrumb'
import { menuRouteConfig } from './components/menu'
import { imageRouteConfig } from './components/image'
import { imageGroupRouteConfig } from './components/image-group'
import { imagePreviewRouteConfig } from './components/image-preview'
import { anchorRouteConfig } from './components/anchor'
import { textRouteConfig } from './components/text'
import { textEllipsisRouteConfig } from './components/text-ellipsis'
import { linkRouteConfig } from './components/link'
import { tagRouteConfig } from './components/tag'
import { buttonRouteConfig } from './components/button'
import { dividerRouteConfig } from './components/divider'
import { segmentedRouteConfig } from './components/segmented'
import { rateRouteConfig } from './components/rate'
import { radioRouteConfig } from './components/radio'
import { checkboxRouteConfig } from './components/checkbox'
import { sliderRouteConfig } from './components/slider'
import { splitterRouteConfig } from './components/splitter'
import { inputRouteConfig } from './components/input'
import { passwordInputRouteConfig } from './components/password-input'
import { numberInputRouteConfig } from './components/number-input'
import { textareaRouteConfig } from './components/textarea'
import { colorPickerRouteConfig } from './components/color-picker'
import { iconPickerRouteConfig } from './components/icon-picker'
import { selectRouteConfig } from './components/select'
import { cascaderRouteConfig } from './components/cascader'
import { pagerRouteConfig } from './components/pager'
import { emptyRouteConfig } from './components/empty'
import { resultRouteConfig } from './components/result'
import { noticeBarRouteConfig } from './components/notice-bar'
import { tooltipRouteConfig } from './components/tooltip'
import { switchRouteConfig } from './components/switch'
import { pulldownRouteConfig } from './components/pulldown'
import { collapseRouteConfig } from './components/collapse'
import { tabsRouteConfig } from './components/tabs'
import { scrollbarRouteConfig } from './components/scrollbar'
import { drawerRouteConfig } from './components/drawer'
import { loadingRouteConfig } from './components/loading'
import { tipRouteConfig } from './components/tip'
import { alertRouteConfig } from './components/alert'
import { cardRouteConfig } from './components/card'
import { carouselRouteConfig } from './components/carousel'
import { spaceRouteConfig } from './components/space'
import { calendarRouteConfig } from './components/calendar'
import { printRouteConfig } from './components/print'
import { watermarkRouteConfig } from './components/watermark'
import { contextMenuRouteConfig } from './components/context-menu'
import { countdownRouteConfig } from './components/countdown'
import { tableSelectRouteConfig } from './components/table-select'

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
  {
    path: '/:pathMatch(.*)*',
    redirect: {
      name: 'StartUIInstall'
    }
  },
  {
    path: '/',
    redirect: {
      name: 'StartUIInstall'
    }
  },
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
      {
        path: 'globalConfig',
        name: 'StartConfig',
        component: () => import('@/views/start/config/CodeExample.vue')
      },
      {
        path: 'icons',
        name: 'StartIcons',
        component: () => import('@/views/start/icon/CodeExample.vue')
      },
      {
        path: 'theme',
        name: 'StartTheme',
        component: () => import('@/views/start/theme/CodeExample.vue')
      },
      {
        path: 'i18n',
        name: 'StartI18n',
        component: () => import('@/views/start/i18n/CodeExample.vue')
      },
      {
        path: 'translate',
        name: 'StartTranslate',
        component: () => import('@/views/start/translate/CodeExample.vue')
      },
      {
        path: 'i18nCDN',
        name: 'StartI18nCDN',
        component: () => import('@/views/start/i18nCDN/CodeExample.vue')
      },
      {
        path: 'z-index',
        name: 'StartUseZIndex',
        component: () => import('@/views/start/z-index/CodeExample.vue')
      },
      {
        path: 'permission',
        name: 'StartPermission',
        component: () => import('@/views/start/permission/CodeExample.vue')
      },
      { path: 'scrollbar', name: 'StartScrollbar', component: () => import('@/views/start/scrollbar/CodeExample.vue') },
      {
        path: 'freeDonation',
        name: 'FreeDonation',
        component: FreeDonation
      },
      {
        path: 'joinSponsor',
        name: 'JoinSponsor',
        component: JoinSponsor
      }
    ]
  },
  {
    path: '/enterprise',
    component: PageLayout,
    children: [
      {
        path: 'preview/:previewCode',
        name: 'EnterprisePreview',
        component: EnterprisePreview
      }
    ]
  },
  {
    path: '/tool',
    component: PageLayout,
    children: [
      {
        path: 'clipboard',
        name: 'ToolClipboard',
        component: () => import('@/views/tool/clipboard/CodeExample.vue')
      }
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
      {
        path: ':name/api',
        name: 'DocsApi',
        component: () => import('@/views/api/DocsApi.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes
})

export default router
