import { NavVO } from '@/common/nav'

export const textareaNavConfig: NavVO = {
  // Textarea 多行文本输入
  i18nKey: 'app.compNames.textarea',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'textarea' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.textareaSize', routerLink: { name: 'ComponentTextareaSize' } },
    // 查看模式
    { i18nKey: 'app.compMenu.textareaReadonly', routerLink: { name: 'ComponentTextareaReadonly' } },
    // 不可编辑
    { i18nKey: 'app.compMenu.textareaEditable', routerLink: { name: 'ComponentTextareaEditable' } },
    // 可清除
    { i18nKey: 'app.compMenu.textareaClearable', routerLink: { name: 'ComponentTextareaClearable' } },
    // 自动去掉左右空格
    { i18nKey: 'app.compMenu.textareaTrim', routerLink: { name: 'ComponentTextareaTrim' } },
    // 禁用
    { i18nKey: 'app.compMenu.textareaDisabled', routerLink: { name: 'ComponentTextareaDisabled' } },
    // 字数统计
    { i18nKey: 'app.compMenu.textareaCount', routerLink: { name: 'ComponentTextareaCount' } },
    // 自适应高度
    { i18nKey: 'app.compMenu.textareaAutosize', routerLink: { name: 'ComponentTextareaAutosize' } },
    // 可调节高度
    { i18nKey: 'app.compMenu.textareaResize', routerLink: { name: 'ComponentTextareaResize' } },
    // 权限码
    { i18nKey: 'app.compMenu.textareaPermissionCode', routerLink: { name: 'ComponentTextareaPermissionCode' } }
  ]
}
