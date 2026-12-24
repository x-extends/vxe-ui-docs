<template>
  <div>
    <CodeLight path="upload/file/uploadMethod/Demo1">
      <template #tip>
        <!--上传方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileUploadMethod')">
          <div>演示 <ApiLink name="upload" /> 的上传方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
