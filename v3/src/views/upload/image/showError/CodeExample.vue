<template>
  <div>
    <CodeLight path="upload/image/showError/Demo1" preview-path="/resource/docsImg/upload_image_show_error.gif">
      <template #tip>
        <!--失败重新上传-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageShowError')">
          <div>自定义重新上传，通过参数 show-error-status 启用，当上传失败时，可以点击重新上传按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
