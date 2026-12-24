<template>
  <div>
    <CodeLight path="upload/image/beforeDownloadMethod/Demo1">
      <template #tip>
        <!--阻止下载-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageBeforeDownloadMethod')">
          <div>通过 <ApiLink name="upload" prop="before-download-method" /> 设置下载前方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
