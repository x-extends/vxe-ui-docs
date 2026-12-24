<template>
  <div>
    <CodeLight path="upload/global/saveFile/Demo1">
      <template #tip>
        <!--下载文件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadGlobalSaveFile')">
          <div>演示 <ApiLink name="upload" /> 的下载文件</div>
        </vxe-tip>
        <!--调用下载文件-->
        <vxe-tip status="success" :title="$t('app.compTips.uploadGlobalSaveFileD12')">
          <div>调用下载文件：VxeUI.saveFile({</div>
          <div>filename: string</div>
          <div>type?: string</div>
          <div>content: string | blob</div>
          <div>})</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
