<template>
  <div>
    <CodeLight path="upload/image/limitCount/Demo1">
      <template #tip>
        <!--限制上传数量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageLimitCount')">
          <div>支持限制上传文件的最大数量</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
