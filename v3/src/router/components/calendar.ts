import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const calendarRouteConfig: RouteRecordConfig = {
  path: 'calendar',
  component: RouteLayout,
  children: [
    {
      path: 'size',
      name: 'ComponentCalendarSize',
      component: () => import('@/views/calendar/size/CodeExample.vue')
    },
    {
      path: 'height',
      name: 'ComponentCalendarHeight',
      component: () => import('@/views/calendar/height/CodeExample.vue')
    },
    {
      path: 'date',
      name: 'ComponentCalendarDate',
      component: () => import('@/views/calendar/date/CodeExample.vue')
    },
    {
      path: 'week',
      name: 'ComponentCalendarWeek',
      component: () => import('@/views/calendar/week/CodeExample.vue')
    },
    {
      path: 'month',
      name: 'ComponentCalendarMonth',
      component: () => import('@/views/calendar/month/CodeExample.vue')
    },
    {
      path: 'quarter',
      name: 'ComponentCalendarQuarter',
      component: () => import('@/views/calendar/quarter/CodeExample.vue')
    },
    {
      path: 'year',
      name: 'ComponentCalendarYear',
      component: () => import('@/views/calendar/year/CodeExample.vue')
    },
    {
      path: 'cellStyle',
      name: 'ComponentCalendarCellStyle',
      component: () => import('@/views/calendar/cellStyle/CodeExample.vue')
    },
    {
      path: 'festivalMethod',
      name: 'ComponentCalendarFestivalMethod',
      component: () => import('@/views/calendar/festivalMethod/CodeExample.vue')
    },
    {
      path: 'events',
      name: 'ComponentCalendarFestivalEvents',
      component: () => import('@/views/calendar/events/CodeExample.vue')
    },
    {
      path: 'menu',
      component: RouteLayout,
      children: [
        { path: 'basics', name: 'ComponentCalendarMenuBasics', component: () => import('@/views/calendar/menu/basics/CodeExample.vue') },
        { path: 'icon', name: 'ComponentCalendarMenuIcon', component: () => import('@/views/calendar/menu/icon/CodeExample.vue') },
        { path: 'disabled', name: 'ComponentCalendarMenuDisabled', component: () => import('@/views/calendar/menu/disabled/CodeExample.vue') },
        { path: 'visible', name: 'ComponentCalendarMenuVisible', component: () => import('@/views/calendar/menu/visible/CodeExample.vue') },
        { path: 'loading', name: 'ComponentCalendarMenuLoading', component: () => import('@/views/calendar/menu/loading/CodeExample.vue') },
        { path: 'visibleMethod', name: 'ComponentCalendarMenuVisibleMethod', component: () => import('@/views/calendar/menu/visibleMethod/CodeExample.vue') }
      ]
    }
  ]
}
