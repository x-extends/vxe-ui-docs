<template>
  <div>
    <CodeLight path="upload/file/events/Demo1">
      <template #tip>
        <!--事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileEvents')">
          <div>常用上传事件 upload-success、upload-error、upload-end、upload-queue-end、change</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
