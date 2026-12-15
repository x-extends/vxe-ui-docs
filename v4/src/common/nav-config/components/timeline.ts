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
    { i18nKey: 'app.compMenu.timelineOptions', routerLink: { name: 'ComponentTimelineOptions' } }
  ]
}
