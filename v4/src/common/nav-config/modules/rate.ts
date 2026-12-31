import { NavVO } from '@/common/nav'

export const rateNavConfig: NavVO = {
  // Rate 评分
  i18nKey: 'app.compNames.rate',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'rate' } } },
    // 基础
    { i18nKey: 'app.compMenu.rateBase', routerLink: { name: 'ComponentRateBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.rateSize', routerLink: { name: 'ComponentRateSize' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.rateStatus', routerLink: { name: 'ComponentRateStatus' } },
    // 禁用状态
    { i18nKey: 'app.compMenu.rateDisabled', routerLink: { name: 'ComponentRateDisabled' } },
    // 星星总数
    { i18nKey: 'app.compMenu.rateMax', routerLink: { name: 'ComponentRateMax' } },
    // 允许半选
    { i18nKey: 'app.compMenu.rateAllowHalf', routerLink: { name: 'ComponentRateAllowHalf' } },
    // 可清空
    { i18nKey: 'app.compMenu.rateClearable', routerLink: { name: 'ComponentRateClearable' } },
    // 显示分数文本
    { i18nKey: 'app.compMenu.rateShowText', routerLink: { name: 'ComponentRateShowText' } },
    // 权限码
    { i18nKey: 'app.compMenu.ratePermissionCode', routerLink: { name: 'ComponentRatePermissionCode' } }
  ]
}
