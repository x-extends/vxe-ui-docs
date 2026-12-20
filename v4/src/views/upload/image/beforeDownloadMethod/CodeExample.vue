<template>
  <div>
    <CodeLight path="upload/image/beforeDownloadMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="阻止下载">
          <div>通过 <ApiLink name="upload" prop="before-download-method" /> 设置下载前方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
