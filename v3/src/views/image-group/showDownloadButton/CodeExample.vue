<template>
  <div>
    <CodeLight path="image-group/showDownloadButton/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示下载按钮">
          <div>通过设置 <ApiLink name="image-group" prop="show-preview" /> 和 <ApiLink name="image-group" prop="show-download-button" /> 显示下载按钮</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>需要注意图片路径是否允许跨域请求，如果不支持则无法下载</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
