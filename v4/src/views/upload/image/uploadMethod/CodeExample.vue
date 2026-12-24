<template>
  <div>
    <CodeLight path="upload/image/uploadMethod/Demo1">
      <template #tip>
        <!--上传方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageUploadMethod')">
          <div>演示 <ApiLink name="upload" /> 的上传方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
