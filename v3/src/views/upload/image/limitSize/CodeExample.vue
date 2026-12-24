<template>
  <div>

    <CodeLight path="upload/image/limitSize/Demo1">
      <template #tip>
        <!--限制附件大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageLimitSize')">
          <div>支持限制上传文件的大小，单位是 M</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
