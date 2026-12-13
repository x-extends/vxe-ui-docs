import { NavVO } from '@/common/nav'

export const resultNavConfig: NavVO = {
  // 结果页
  i18nKey: 'app.aside.menu.resultTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'result' } } },
    // 基础用法
    { i18nKey: 'app.aside.menu.feedbackResultBase', routerLink: { name: 'ComponentResultBase' } },
    // 图标
    { i18nKey: 'app.aside.menu.feedbackResultIcon', routerLink: { name: 'ComponentResultIcon' } },
    // 状态颜色
    { i18nKey: 'app.aside.menu.feedbackResultStatusColor', routerLink: { name: 'ComponentResultStatus' } },
    // 自定义图片地址
    { i18nKey: 'app.aside.menu.feedbackResultImageUrl', routerLink: { name: 'ComponentResultImageUrl' } },
    // 额外内容
    { i18nKey: 'app.aside.menu.feedbackResultExtra', routerLink: { name: 'ComponentResultExtra' } }
  ]
}
