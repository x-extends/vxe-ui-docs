import { NavVO } from '@/common/nav'

export const avatarNavConfig: NavVO = {
  // Avatar 头像
  i18nKey: 'app.compNames.avatar',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'avatar' } } },
    // 基础
    { i18nKey: 'app.compMenu.avatarBase', routerLink: { name: 'ComponentAvatarBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.avatarSize', routerLink: { name: 'ComponentAvatarSize' } },
    // 图标
    { i18nKey: 'app.compMenu.avatarIcon', routerLink: { name: 'ComponentAvatarIcon' } },
    // 圆形
    { i18nKey: 'app.compMenu.avatarCircle', routerLink: { name: 'ComponentAvatarCircle' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.avatarStatus', routerLink: { name: 'ComponentAvatarStatus' } },
    // 小圆点
    { i18nKey: 'app.compMenu.avatarDot', routerLink: { name: 'ComponentAvatarDot' } },
    // 徽标数量
    { i18nKey: 'app.compMenu.avatarCount', routerLink: { name: 'ComponentAvatarCount' } },
    // 文字内容
    { i18nKey: 'app.compMenu.avatarContent', routerLink: { name: 'ComponentAvatarContent' } },
    // 宽高
    { i18nKey: 'app.compMenu.avatarWidthHeight', routerLink: { name: 'ComponentAvatarWidthHeight' } }
  ]
}
