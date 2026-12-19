import { NavVO } from '@/common/nav'

export const backtopNavConfig: NavVO = {
  // Backtop 回到顶部
  i18nKey: 'app.compNames.backtop',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'backtop' } }, keywords: 'vxe-backtop' },
    // 基础
    { i18nKey: 'app.compMenu.backtopBase', routerLink: { name: 'ComponentBacktopBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.backtopSize', routerLink: { name: 'ComponentBacktopSize' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.backtopStatus', routerLink: { name: 'ComponentBacktopStatus' } },
    // 圆形
    { i18nKey: 'app.compMenu.backtopCircle', routerLink: { name: 'ComponentBacktopCircle' } },
    // 图标
    { i18nKey: 'app.compMenu.backtopIcon', routerLink: { name: 'ComponentBacktopIcon' } },
    // 文字
    { i18nKey: 'app.compMenu.backtopContent', routerLink: { name: 'ComponentBacktopContent' } },
    // 自定义位置
    { i18nKey: 'app.compMenu.backtopPos', routerLink: { name: 'ComponentBacktopPos' } },
    // 其他
    { i18nKey: 'app.compMenu.backtopOther', routerLink: { name: 'ComponentBacktopOther' } },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.backtopCustomSlotTemplate',
      children: [
        // 自定义内容模板
        { i18nKey: 'app.compMenu.backtopTemplateDefault', routerLink: { name: 'ComponentBacktopTemplateDefault' } },
        // 自定义顶部模板
        { i18nKey: 'app.compMenu.backtopTemplateTop', routerLink: { name: 'ComponentBacktopTemplateTop' } },
        // 自定义底部模板
        { i18nKey: 'app.compMenu.backtopTemplateBottom', routerLink: { name: 'ComponentBacktopTemplateBottom' } }
      ]
    }
  ]
}
