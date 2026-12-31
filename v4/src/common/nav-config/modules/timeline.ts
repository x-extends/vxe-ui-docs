import { NavVO } from '@/common/nav'

export const timelineNavConfig: NavVO = {
  // Timeline 时间轴
  i18nKey: 'app.compNames.timeline',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'timeline' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.timelineSize', routerLink: { name: 'ComponentTimelineSize' } },
    // 布局方式
    { i18nKey: 'app.compMenu.timelineVertical', routerLink: { name: 'ComponentTimelineVertical' } },
    // 逆序排序
    { i18nKey: 'app.compMenu.timelineReverse', routerLink: { name: 'ComponentTimelineReverse' } },
    // 配置式
    { i18nKey: 'app.compMenu.timelineOptions', routerLink: { name: 'ComponentTimelineOptions' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.timelineStatus', routerLink: { name: 'ComponentTimelineStatus' } },
    // 节点图标
    { i18nKey: 'app.compMenu.timelineIcon', routerLink: { name: 'ComponentTimelineIcon' } },
    // 时间
    { i18nKey: 'app.compMenu.timelineTime', routerLink: { name: 'ComponentTimelineTime' } },
    // 点击事件
    { i18nKey: 'app.compMenu.timelineEvents', routerLink: { name: 'ComponentTimelineEvents' } }
  ]
}
