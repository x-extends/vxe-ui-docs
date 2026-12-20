<template>
  <div>
    <CodeLight path="upload/global/saveFile/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="下载文件">
          <div>演示 <ApiLink name="upload" /> 的下载文件</div>
        </vxe-tip>
        <vxe-tip status="success" title="调用下载文件">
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
