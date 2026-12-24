<template>
  <div>
    <CodeLight path="image-group/showDownloadButton/Demo1">
      <template #tip>
        <!--下载按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageGroupShowDownloadButton')">
          <div>通过设置 <ApiLink name="image-group" prop="show-download-button" /> 显示下载按钮</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.imageGroupShowDownloadButtonD12')">
          <div>需要注意图片路径是否允许跨域请求，如果不支持则无法下载</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
