import { NavVO } from '@/common/nav'

export const textNavConfig: NavVO = {
  // Text 文本
  i18nKey: 'app.compNames.text',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'text' } }, keywords: 'vxe-textT' },
    // 尺寸大小
    { i18nKey: 'app.compMenu.textSize', routerLink: { name: 'ComponentTextSize' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.textStatus', routerLink: { name: 'ComponentTextStatus' } },
    // 加载中
    { i18nKey: 'app.compMenu.textLoading', routerLink: { name: 'ComponentTextLoading' } },
    // 前缀图标
    { i18nKey: 'app.compMenu.textIcon', routerLink: { name: 'ComponentTextIcon' } },
    // 后缀图标
    { i18nKey: 'app.compMenu.textSuffixIcon', routerLink: { name: 'ComponentTextSuffixIcon' } },
    // 点击复制内容
    { i18nKey: 'app.compMenu.textClickToCopy', routerLink: { name: 'ComponentTextClickToCopy' } }
  ]
}
