import { NavVO } from '@/common/nav'

export const stepsNavConfig: NavVO = {
  // Steps 步骤条
  i18nKey: 'app.compNames.steps',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'steps' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.stepsSize', routerLink: { name: 'ComponentStepsSize' } },
    // 绑定值
    { i18nKey: 'app.compMenu.stepsValue', routerLink: { name: 'ComponentStepsValue' } },
    // 显示步骤序号
    { i18nKey: 'app.compMenu.stepsShowNum', routerLink: { name: 'ComponentStepsShowNum' } },
    // 显示状态图标
    { i18nKey: 'app.compMenu.stepsShowIcon', routerLink: { name: 'ComponentStepsShowIcon' } },
    // 布局方式
    { i18nKey: 'app.compMenu.stepsVertical', routerLink: { name: 'ComponentStepsVertical' } },
    // 配置式
    { i18nKey: 'app.compMenu.stepsOptions', routerLink: { name: 'ComponentStepsOptions' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.stepsStatus', routerLink: { name: 'ComponentStepsStatus' } },
    // 简化样式
    { i18nKey: 'app.compMenu.stepsType', routerLink: { name: 'ComponentStepsType' } }
  ]
}
