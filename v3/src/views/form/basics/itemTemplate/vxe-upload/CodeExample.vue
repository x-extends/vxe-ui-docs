<template>
  <div>
    <CodeLight path="form/basics/itemTemplate/vxe-upload/Demo1">
      <template #tip>
        <!--VxeUpload 上传-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsItemTemplateVxeUpload')">
          <div>上传文件</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.formBasicsItemTemplateVxeUploadD12')">
          <div>建议将上传方法配置成全局的，这样就可以实现全配置化</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
