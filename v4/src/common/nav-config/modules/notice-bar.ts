import { NavVO } from '@/common/nav'

export const noticeBarNavConfig: NavVO = {
  // NoticeBar 通知栏
  i18nKey: 'app.compNames.noticeBar',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'notice-bar' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.noticeBarSize', routerLink: { name: 'ComponentNoticeBarSize' } },
    // 横向滚动
    { i18nKey: 'app.compMenu.noticeBarHorizontal', routerLink: { name: 'ComponentNoticeBarHorizontal' } },
    // 垂直滚动
    { i18nKey: 'app.compMenu.noticeBarVertical', routerLink: { name: 'ComponentNoticeBarVertical' } },
    // 滚动方向
    { i18nKey: 'app.compMenu.noticeBarDirection', routerLink: { name: 'ComponentNoticeBarDirection' } },
    // 滚动速度
    { i18nKey: 'app.compMenu.noticeBarSpeed', routerLink: { name: 'ComponentNoticeBarSpeed' } },
    // 动画时间
    { i18nKey: 'app.compMenu.noticeBarDuration', routerLink: { name: 'ComponentNoticeBarDuration' } },
    // 循环滚动
    { i18nKey: 'app.compMenu.noticeBarLoop', routerLink: { name: 'ComponentNoticeBarLoop' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.noticeBarStatus', routerLink: { name: 'ComponentNoticeBarStatus' } },
    // 关闭按钮
    { i18nKey: 'app.compMenu.noticeBarClose', routerLink: { name: 'ComponentNoticeBarClose' } },
    {
    // 自定义插槽模板
      // 自定义插槽模板
      i18nKey: 'app.compMenu.noticeBarCustomSlotTemplate',
      children: [
      // 自定义内容模板
        // 自定义内容模板
        { i18nKey: 'app.compMenu.noticeBarTemplateDefault', routerLink: { name: 'ComponentNoticeBarTemplateDefault' } },
        // 自定义前缀模板
        { i18nKey: 'app.compMenu.noticeBarTemplatePrefix', routerLink: { name: 'ComponentNoticeBarTemplatePrefix' } },
        // 自定义后缀模板
        { i18nKey: 'app.compMenu.noticeBarTemplateSuffix', routerLink: { name: 'ComponentNoticeBarTemplateSuffix' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.noticeBarPermissionCode', routerLink: { name: 'ComponentNoticeBarPermissionCode' } }
  ]
}
