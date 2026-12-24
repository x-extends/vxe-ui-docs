<template>
  <div>
    <CodeLight path="upload/file/downloadMethod/Demo1">
      <template #tip>
        <!--下载文件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileDownloadMethod')">
          <div>通过 <ApiLink name="upload" prop="show-download-button" /> 设置显示下载按钮，配合 <ApiLink name="upload" prop="download-method" /> 来自定义实现下载方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
