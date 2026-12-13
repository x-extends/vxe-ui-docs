import { NavVO } from '@/common/nav'

export const noticeBarNavConfig: NavVO = {
  // 通告栏
  i18nKey: 'app.aside.menu.noticeBarTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'notice-bar' } } },
    // 尺寸
    { i18nKey: 'app.aside.menu.feedbackNoticeBarSize', routerLink: { name: 'ComponentNoticeBarSize' } },
    // 横向滚动
    { i18nKey: 'app.aside.menu.feedbackNoticeBarHorizontal', routerLink: { name: 'ComponentNoticeBarHorizontal' } },
    // 滚动方向
    { i18nKey: 'app.aside.menu.feedbackNoticeBarDirection', routerLink: { name: 'ComponentNoticeBarDirection' } },
    // 滚动速度
    { i18nKey: 'app.aside.menu.feedbackNoticeBarSpeed', routerLink: { name: 'ComponentNoticeBarSpeed' } },
    // 停留时长
    { i18nKey: 'app.aside.menu.feedbackNoticeBarDuration', routerLink: { name: 'ComponentNoticeBarDuration' } },
    // 循环次数
    { i18nKey: 'app.aside.menu.feedbackNoticeBarLoop', routerLink: { name: 'ComponentNoticeBarLoop' } },
    {
    // 自定义插槽模板
      i18nKey: 'app.aside.menu.feedbackNoticeBarCustomSlotTemplate',
      children: [
      // 自定义内容模板
        { i18nKey: 'app.aside.menu.feedbackNoticeBarCustomContentTemplate', routerLink: { name: 'ComponentNoticeBarTemplateDefault' } },
        // 自定义前缀模板
        { i18nKey: 'app.aside.menu.feedbackNoticeBarCustomPrefixTemplate', routerLink: { name: 'ComponentNoticeBarTemplatePrefix' } },
        // 自定义后缀模板
        { i18nKey: 'app.aside.menu.feedbackNoticeBarCustomSuffixTemplate', routerLink: { name: 'ComponentNoticeBarTemplateSuffix' } }
      ]
    }
  ]
}
