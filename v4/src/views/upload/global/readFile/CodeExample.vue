<template>
  <div>
    <CodeLight path="upload/global/readFile/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="读取本地文件">
          <div>演示 <ApiLink name="upload" /> 的读取本地文件</div>
        </vxe-tip>
        <vxe-tip status="success" title="调用读取文件">
          <div>调用读取文件：VxeUI.readFile({</div>
          <div>multiple?: boolean</div>
          <div>types?: string[]</div>
          <div>})</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
