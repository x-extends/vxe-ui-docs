import { NavVO } from '@/common/nav'

export const textEllipsisNavConfig: NavVO = {
  // TextEllipsis 文本溢出省略
  i18nKey: 'app.compNames.textEllipsis',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'text-ellipsis' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.textEllipsisSize', routerLink: { name: 'ComponentTextEllipsisSize' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.textEllipsisStatus', routerLink: { name: 'ComponentTextEllipsisStatus' } },
    // 单行溢出省略
    { i18nKey: 'app.compMenu.textEllipsisIconLineSingle', routerLink: { name: 'ComponentTextEllipsisIconLineSingle' } },
    // 多行溢出省略
    { i18nKey: 'app.compMenu.textEllipsisLineClamp', routerLink: { name: 'ComponentTextEllipsisLineClamp' } }
  ]
}
