import { NavVO } from '@/common/nav'

export const countdownNavConfig: NavVO = {
  // Countdown 倒计时
  i18nKey: 'app.compNames.countdown',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'countdown' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.countdownSize', routerLink: { name: 'ComponentCountdownSize' } },
    // 基础
    { i18nKey: 'app.compMenu.countdownBase', routerLink: { name: 'ComponentCountdownBase' } },
    // 格式化
    { i18nKey: 'app.compMenu.countdownFormat', routerLink: { name: 'ComponentCountdownFormat' } },
    // 前缀后缀配置
    { i18nKey: 'app.compMenu.countdownPrefixSuffix', routerLink: { name: 'ComponentCountdownPrefixSuffix' } },
    // 事件监听
    { i18nKey: 'app.compMenu.countdownEvents', routerLink: { name: 'ComponentCountdownEvents' } },
    // 自定义插槽模板
    { i18nKey: 'app.compMenu.countdownTemplate', routerLink: { name: 'ComponentCountdownTemplate' } }
  ]
}
