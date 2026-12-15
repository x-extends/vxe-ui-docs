import { NavVO } from '@/common/nav'

export const calendarNavConfig: NavVO = {
  // Calendar 日历
  i18nKey: 'app.compNames.calendar',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'calendar' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.calendarSize', routerLink: { name: 'ComponentCalendarSize' } },
    // 高度
    { i18nKey: 'app.compMenu.calendarHeight', routerLink: { name: 'ComponentCalendarHeight' } },
    // 日期视图
    { i18nKey: 'app.compMenu.calendarDate', routerLink: { name: 'ComponentCalendarDate' } },
    // 周视图
    { i18nKey: 'app.compMenu.calendarWeek', routerLink: { name: 'ComponentCalendarWeek' } },
    // 月度图
    { i18nKey: 'app.compMenu.calendarMonth', routerLink: { name: 'ComponentCalendarMonth' } },
    // 季度图
    { i18nKey: 'app.compMenu.calendarQuarter', routerLink: { name: 'ComponentCalendarQuarter' } },
    // 年度视图
    { i18nKey: 'app.compMenu.calendarYear', routerLink: { name: 'ComponentCalendarYear' } },
    // 自定义样式
    { i18nKey: 'app.compMenu.calendarCellStyle', routerLink: { name: 'ComponentCalendarCellStyle' } },
    // 显示节假日
    { i18nKey: 'app.compMenu.calendarFestivalMethod', routerLink: { name: 'ComponentCalendarFestivalMethod' } },
    // 事件监听
    { i18nKey: 'app.compMenu.calendarFestivalEvents', routerLink: { name: 'ComponentCalendarFestivalEvents' } },
    {
      // 右键菜单
      i18nKey: 'app.compMenu.calendarContextMenu',
      children: [
        // 配置菜单
        { i18nKey: 'app.compMenu.calendarMenuBasics', routerLink: { name: 'ComponentCalendarMenuBasics' } },
        // 前缀与后缀
        { i18nKey: 'app.compMenu.calendarMenuIcon', routerLink: { name: 'ComponentCalendarMenuIcon' } },
        // 是否禁用
        { i18nKey: 'app.compMenu.calendarMenuDisabled', routerLink: { name: 'ComponentCalendarMenuDisabled' } },
        // 是否显示
        { i18nKey: 'app.compMenu.calendarMenuVisible', routerLink: { name: 'ComponentCalendarMenuVisible' } },
        // 异步加载中
        { i18nKey: 'app.compMenu.calendarMenuLoading', routerLink: { name: 'ComponentCalendarMenuLoading' } },
        // 权限控制
        { i18nKey: 'app.compMenu.calendarMenuVisibleMethod', routerLink: { name: 'ComponentCalendarMenuVisibleMethod' } }
      ]
    }
  ]
}
