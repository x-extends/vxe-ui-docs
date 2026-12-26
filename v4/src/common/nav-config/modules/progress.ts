import { NavVO } from '@/common/nav'

export const progressNavConfig: NavVO = {
  // 进度条
  i18nKey: 'app.compNames.progress',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'progress' } } },
    // 基础
    { i18nKey: 'app.compMenu.progressBase', routerLink: { name: 'ComponentProgressBase' } },
    // 进度条类型
    { i18nKey: 'app.compMenu.progressType', routerLink: { name: 'ComponentProgressType' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.progressSize', routerLink: { name: 'ComponentProgressSize' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.progressStatus', routerLink: { name: 'ComponentProgressStatus' } },
    // 进度文本
    { i18nKey: 'app.compMenu.progressText', routerLink: { name: 'ComponentProgressText' } },
    // 样式
    { i18nKey: 'app.compMenu.progressStyle', routerLink: { name: 'ComponentProgressStyle' } },
    // 条纹动画
    { i18nKey: 'app.compMenu.progressStriped', routerLink: { name: 'ComponentProgressStriped' } },
    // 垂直布局
    { i18nKey: 'app.compMenu.progressVertical', routerLink: { name: 'ComponentProgressVertical' } },
    // 不确定进度
    { i18nKey: 'app.compMenu.progressIndeterminate', routerLink: { name: 'ComponentProgressIndeterminate' } },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.progressCustomSlotTemplate',
      children: [
        // 自定义内容模板
        { i18nKey: 'app.compMenu.progressTemplateDefault', routerLink: { name: 'ComponentProgressTemplateDefault' } }
      ]
    }
  ]
}
