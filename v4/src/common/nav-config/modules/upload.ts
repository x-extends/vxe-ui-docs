import { NavVO } from '@/common/nav'

export const uploadNavConfig: NavVO = {
  // Upload 上传
  i18nKey: 'app.compNames.upload',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'upload' } } },
    {
      // 全局调用
      i18nKey: 'app.compMenu.uploadGlobalInvoke',
      children: [
        // 读取文件
        { i18nKey: 'app.compMenu.uploadGlobalReadFile', routerLink: { name: 'ComponentUploadGlobalReadFile' } },
        // 下载文件
        { i18nKey: 'app.compMenu.uploadGlobalSaveFile', routerLink: { name: 'ComponentUploadGlobalSaveFile' } }
      ]
    },
    {
      // 文件上传
      i18nKey: 'app.compMenu.uploadFileUpload',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.uploadFileSize', routerLink: { name: 'ComponentUploadFileSize' } },
        // 单选模式
        { i18nKey: 'app.compMenu.uploadFileBase', routerLink: { name: 'ComponentUploadFileBase' } },
        // 只读状态
        { i18nKey: 'app.compMenu.uploadFileReadonly', routerLink: { name: 'ComponentUploadFileReadonly' } },
        // 禁用状态
        { i18nKey: 'app.compMenu.uploadFileDisabled', routerLink: { name: 'ComponentUploadFileDisabled' } },
        // 附加类名
        { i18nKey: 'app.compMenu.uploadFileClassName', routerLink: { name: 'ComponentUploadFileClassName' } },
        // 自定义预览
        { i18nKey: 'app.compMenu.uploadFileCustomReview', routerLink: { name: 'ComponentUploadFileCustomReview' } },
        // 上传方法
        { i18nKey: 'app.compMenu.uploadFileUploadMethod', routerLink: { name: 'ComponentUploadFileUploadMethod' } },
        // 阻止上传
        { i18nKey: 'app.compMenu.uploadFileBeforeSelectMethod', routerLink: { name: 'ComponentUploadFileBeforeSelectMethod' } },
        // 下载文件
        { i18nKey: 'app.compMenu.uploadFileDownloadMethod', routerLink: { name: 'ComponentUploadFileDownloadMethod' } },
        // 阻止下载
        { i18nKey: 'app.compMenu.uploadFileBeforeDownloadMethod', routerLink: { name: 'ComponentUploadFileBeforeDownloadMethod' } },
        // 多选模式
        { i18nKey: 'app.compMenu.uploadFileMultiple', routerLink: { name: 'ComponentUploadFileMultiple' } },
        // 文件夹上传
        { i18nKey: 'app.compMenu.uploadFileDirectory', routerLink: { name: 'ComponentUploadFileDirectory' } },
        // 显示列表
        { i18nKey: 'app.compMenu.uploadFileShowList', routerLink: { name: 'ComponentUploadFileShowList' } },
        // 提示
        { i18nKey: 'app.compMenu.uploadFileTip', routerLink: { name: 'ComponentUploadFileTip' } },
        // 拖拽上传
        { i18nKey: 'app.compMenu.uploadFileDragToUpload', routerLink: { name: 'ComponentUploadFileDragToUpload' } },
        // 粘贴上传
        { i18nKey: 'app.compMenu.uploadFilePasteToUpload', routerLink: { name: 'ComponentUploadFilePasteToUpload' } },
        // 上传进度
        { i18nKey: 'app.compMenu.uploadFileProgress', routerLink: { name: 'ComponentUploadFileProgress' } },
        // 唯一值模式
        { i18nKey: 'app.compMenu.uploadFileSingleMode', routerLink: { name: 'ComponentUploadFileSingleMode' } },
        // URL 模式
        { i18nKey: 'app.compMenu.uploadFileUrlMode', routerLink: { name: 'ComponentUploadFileUrlMode' } },
        // 指定文件类型
        { i18nKey: 'app.compMenu.uploadFileTypes', routerLink: { name: 'ComponentUploadFileTypes' } },
        // 限制上传数量
        { i18nKey: 'app.compMenu.uploadFileLimitCount', routerLink: { name: 'ComponentUploadFileLimitCount' } },
        // 限制附件大小
        { i18nKey: 'app.compMenu.uploadFileLimitSize', routerLink: { name: 'ComponentUploadFileLimitSize' } },
        // 删除文件
        { i18nKey: 'app.compMenu.uploadFileRemoveMethod', routerLink: { name: 'ComponentUploadFileRemoveMethod' } },
        // 阻止删除
        { i18nKey: 'app.compMenu.uploadFileBeforeRemoveMethod', routerLink: { name: 'ComponentUploadFileBeforeRemoveMethod' } },
        // { title: '自定义上传按钮', routerLink: { name: 'ComponentUploadFileShowUploadButton' } },
        // 自动隐藏上传按钮
        { i18nKey: 'app.compMenu.uploadFileAutoHidden', routerLink: { name: 'ComponentUploadFileAutoHidden' } },
        // 显示更多
        { i18nKey: 'app.compMenu.uploadFileMoreBtn', routerLink: { name: 'ComponentUploadFileMoreBtn' } },
        // 拖拽调整顺序
        { i18nKey: 'app.compMenu.uploadFileDragSort', routerLink: { name: 'ComponentUploadFileDragSort' } },
        // 失败重新上传
        { i18nKey: 'app.compMenu.uploadFileShowError', routerLink: { name: 'ComponentUploadFileShowError' } },
        // 手动上传
        { i18nKey: 'app.compMenu.uploadFileManualSubmit', routerLink: { name: 'ComponentUploadFileManualSubmit' } },
        // { title: '自定义操作按钮', routerLink: { name: 'ComponentUploadFileAction' } },
        // 手动操作方法
        { i18nKey: 'app.compMenu.uploadFileOperFn', routerLink: { name: 'ComponentUploadFileOperFn' } },
        // 事件
        { i18nKey: 'app.compMenu.uploadFileEvents', routerLink: { name: 'ComponentUploadFileEvents' } },
        {
          // 自定义操作按钮
          i18nKey: 'app.compMenu.uploadCustomActionButtons',
          children: [
            // 自定义上传按钮模板
            { i18nKey: 'app.compMenu.uploadFileTemplateDefault', routerLink: { name: 'ComponentUploadFileTemplateDefault' } },
            // 自定义上传提示模板
            { i18nKey: 'app.compMenu.uploadFileTemplateTip', routerLink: { name: 'ComponentUploadFileTemplateTip' } },
            // 自定义文件名模板
            { i18nKey: 'app.compMenu.uploadFileTemplateName', routerLink: { name: 'ComponentUploadFileTemplateName' } },
            // 自定义操作按钮模板
            { i18nKey: 'app.compMenu.uploadFileTemplateAction', routerLink: { name: 'ComponentUploadFileTemplateAction' } },
            // 自定义额外操作按钮模板
            { i18nKey: 'app.compMenu.uploadFileTemplateCorner', routerLink: { name: 'ComponentUploadFileTemplateCorner' } },
            // 自定义文件项模板
            { i18nKey: 'app.compMenu.uploadFileTemplateOption', routerLink: { name: 'ComponentUploadFileTemplateOption' } }
          ]
        }
      ]
    },
    {
      // 图片上传
      i18nKey: 'app.compMenu.uploadImageUpload',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.uploadImageSize', routerLink: { name: 'ComponentUploadImageSize' } },
        // 单选模式
        { i18nKey: 'app.compMenu.uploadImageBase', routerLink: { name: 'ComponentUploadImageBase' } },
        // 只读状态
        { i18nKey: 'app.compMenu.uploadImageReadonly', routerLink: { name: 'ComponentUploadImageReadonly' } },
        // 禁用状态
        { i18nKey: 'app.compMenu.uploadImageDisabled', routerLink: { name: 'ComponentUploadImageDisabled' } },
        // 自定义图片宽高
        { i18nKey: 'app.compMenu.uploadImageImgStyle', routerLink: { name: 'ComponentUploadImageImgStyle' } },
        // 圆形图片
        { i18nKey: 'app.compMenu.uploadImageCircle', routerLink: { name: 'ComponentUploadImageCircle' } },
        // 自定义预览
        { i18nKey: 'app.compMenu.uploadImageCustomReview', routerLink: { name: 'ComponentUploadImageCustomReview' } },
        // 上传方法
        { i18nKey: 'app.compMenu.uploadImageUploadMethod', routerLink: { name: 'ComponentUploadImageUploadMethod' } },
        // 阻止上传
        { i18nKey: 'app.compMenu.uploadImageBeforeSelectMethod', routerLink: { name: 'ComponentUploadImageBeforeSelectMethod' } },
        // 下载文件
        { i18nKey: 'app.compMenu.uploadImageDownloadMethod', routerLink: { name: 'ComponentUploadImageDownloadMethod' } },
        // 阻止下载
        { i18nKey: 'app.compMenu.uploadImageBeforeDownloadMethod', routerLink: { name: 'ComponentUploadImageBeforeDownloadMethod' } },
        // 多选模式
        { i18nKey: 'app.compMenu.uploadImageMultiple', routerLink: { name: 'ComponentUploadImageMultiple' } },
        // 文件夹上传
        { i18nKey: 'app.compMenu.uploadImageDirectory', routerLink: { name: 'ComponentUploadImageDirectory' } },
        // 显示列表
        { i18nKey: 'app.compMenu.uploadImageShowList', routerLink: { name: 'ComponentUploadImageShowList' } },
        // 提示
        { i18nKey: 'app.compMenu.uploadImageTip', routerLink: { name: 'ComponentUploadImageTip' } },
        // 拖拽上传
        { i18nKey: 'app.compMenu.uploadImageDragToUpload', routerLink: { name: 'ComponentUploadImageDragToUpload' } },
        // 粘贴上传
        { i18nKey: 'app.compMenu.uploadImagePasteToUpload', routerLink: { name: 'ComponentUploadImagePasteToUpload' } },
        // 上传进度
        { i18nKey: 'app.compMenu.uploadImageProgress', routerLink: { name: 'ComponentUploadImageProgress' } },
        // 唯一值模式
        { i18nKey: 'app.compMenu.uploadImageSingleMode', routerLink: { name: 'ComponentUploadImageSingleMode' } },
        // URL 模式
        { i18nKey: 'app.compMenu.uploadImageUrlMode', routerLink: { name: 'ComponentUploadImageUrlMode' } },
        // 缩略图链接地址
        { i18nKey: 'app.compMenu.uploadImageThumbnailUrl', routerLink: { name: 'ComponentUploadImageThumbnailUrl' } },
        // 指定文件类型
        { i18nKey: 'app.compMenu.uploadImageTypes', routerLink: { name: 'ComponentUploadImageTypes' } },
        // 限制上传数量
        { i18nKey: 'app.compMenu.uploadImageLimitCount', routerLink: { name: 'ComponentUploadImageLimitCount' } },
        // 限制附件大小
        { i18nKey: 'app.compMenu.uploadImageLimitSize', routerLink: { name: 'ComponentUploadImageLimitSize' } },
        // 删除图片
        { i18nKey: 'app.compMenu.uploadImageRemoveMethod', routerLink: { name: 'ComponentUploadImageRemoveMethod' } },
        // 阻止删除
        { i18nKey: 'app.compMenu.uploadImageBeforeRemoveMethod', routerLink: { name: 'ComponentUploadImageBeforeRemoveMethod' } },
        // { title: '自定义上传按钮', routerLink: { name: 'ComponentUploadImageShowUploadButton' } },
        // 自动隐藏按钮
        { i18nKey: 'app.compMenu.uploadImageAutoHidden', routerLink: { name: 'ComponentUploadImageAutoHidden' } },
        // 显示更多
        { i18nKey: 'app.compMenu.uploadImageMoreBtn', routerLink: { name: 'ComponentUploadImageMoreBtn' } },
        // 拖拽调整顺序
        { i18nKey: 'app.compMenu.uploadImageDragSort', routerLink: { name: 'ComponentUploadImageDragSort' } },
        // 失败重新上传
        { i18nKey: 'app.compMenu.uploadImageShowError', routerLink: { name: 'ComponentUploadImageShowError' } },
        // 手动上传
        { i18nKey: 'app.compMenu.uploadImageManualSubmit', routerLink: { name: 'ComponentUploadImageManualSubmit' } },
        // { title: '自定义操作按钮', routerLink: { name: 'ComponentUploadImageAction' } },
        // 手动操作方法
        { i18nKey: 'app.compMenu.uploadImageOperFn', routerLink: { name: 'ComponentUploadImageOperFn' } },
        // 事件
        { i18nKey: 'app.compMenu.uploadImageEvents', routerLink: { name: 'ComponentUploadImageEvents' } },
        {
          // 自定义操作按钮
          i18nKey: 'app.compMenu.uploadCustomActionButtons',
          children: [
            // 自定义上传按钮模板
            { i18nKey: 'app.compMenu.uploadImageTemplateDefault', routerLink: { name: 'ComponentUploadImageTemplateDefault' } },
            // 自定义上传提示模板
            { i18nKey: 'app.compMenu.uploadImageTemplateTip', routerLink: { name: 'ComponentUploadImageTemplateTip' } },
            // { title: '自定义文件名模板', routerLink: { name: 'ComponentUploadImageTemplateName' } },
            // 自定义操作按钮模板
            { i18nKey: 'app.compMenu.uploadImageTemplateAction', routerLink: { name: 'ComponentUploadImageTemplateAction' } },
            // 自定义额外操作按钮模板
            { i18nKey: 'app.compMenu.uploadImageTemplateCorner', routerLink: { name: 'ComponentUploadImageTemplateCorner' } },
            // 自定义文件项模板
            { i18nKey: 'app.compMenu.uploadImageTemplateOption', routerLink: { name: 'ComponentUploadImageTemplateOption' } }
          ]
        }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.uploadPermissionCode', routerLink: { name: 'ComponentUploadPermissionCode' } }
  ]
}
