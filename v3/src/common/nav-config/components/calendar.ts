import { NavVO } from '@/common/nav'

export const calendarNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayCalendarTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'calendar' } } },
    { i18nKey: 'app.aside.menu.displaySize', routerLink: { name: 'ComponentCalendarSize' } },
    { i18nKey: 'app.aside.menu.displayHeight', routerLink: { name: 'ComponentCalendarHeight' } },
    { i18nKey: 'app.aside.menu.displayDateView', routerLink: { name: 'ComponentCalendarDate' } },
    { i18nKey: 'app.aside.menu.displayWeekView', routerLink: { name: 'ComponentCalendarWeek' } },
    { i18nKey: 'app.aside.menu.displayMonthView', routerLink: { name: 'ComponentCalendarMonth' } },
    { i18nKey: 'app.aside.menu.displayQuarterView', routerLink: { name: 'ComponentCalendarQuarter' } },
    { i18nKey: 'app.aside.menu.displayYearView', routerLink: { name: 'ComponentCalendarYear' } },
    { i18nKey: 'app.aside.menu.displayCustomStyle', routerLink: { name: 'ComponentCalendarCellStyle' } },
    { i18nKey: 'app.aside.menu.displayShowFestival', routerLink: { name: 'ComponentCalendarFestivalMethod' } },
    { i18nKey: 'app.aside.menu.displayEventListen', routerLink: { name: 'ComponentCalendarFestivalEvents' } },
    {
      i18nKey: 'app.aside.menu.displayContextMenu',
      children: [
        { i18nKey: 'app.aside.menu.displayConfigMenu', routerLink: { name: 'ComponentCalendarMenuBasics' } },
        { i18nKey: 'app.aside.menu.displayPrefixAndSuffix', routerLink: { name: 'ComponentCalendarMenuIcon' } },
        { i18nKey: 'app.aside.menu.displayIsDisabled', routerLink: { name: 'ComponentCalendarMenuDisabled' } },
        { i18nKey: 'app.aside.menu.displayIsVisible', routerLink: { name: 'ComponentCalendarMenuVisible' } },
        { i18nKey: 'app.aside.menu.displayAsyncLoading', routerLink: { name: 'ComponentCalendarMenuLoading' } },
        { i18nKey: 'app.aside.menu.displayPermissionControl', routerLink: { name: 'ComponentCalendarMenuVisibleMethod' } }
      ]
    }
  ]
}
