<template>
  <div>
    <CodeLight path="upload/file/limitSize/Demo1">
      <template #tip>
        <!--限制附件大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileLimitSize')">
          <div>支持限制上传文件的大小，单位是 M</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
