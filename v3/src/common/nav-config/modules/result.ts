import { NavVO } from '@/common/nav'

export const resultNavConfig: NavVO = {
  // Result 结果
  i18nKey: 'app.compNames.result',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'result' } } },
    // 基础
    { i18nKey: 'app.compMenu.resultBase', routerLink: { name: 'ComponentResultBase' } },
    // 自定义图标
    { i18nKey: 'app.compMenu.resultIcon', routerLink: { name: 'ComponentResultIcon' } },
    // 内置类型
    { i18nKey: 'app.compMenu.resultType', routerLink: { name: 'ComponentResultType' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.resultStatus', routerLink: { name: 'ComponentResultStatus' } },
    // 自定义图片
    { i18nKey: 'app.compMenu.resultImageUrl', routerLink: { name: 'ComponentResultImageUrl' } },
    // 自定义操作按钮
    { i18nKey: 'app.compMenu.resultExtra', routerLink: { name: 'ComponentResultExtra' } }
  ]
}
