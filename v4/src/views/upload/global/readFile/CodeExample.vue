<template>
  <div>
    <CodeLight path="upload/global/readFile/Demo1">
      <template #tip>
        <!--读取文件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadGlobalReadFile')">
          <div>演示 <ApiLink name="upload" /> 的读取本地文件</div>
        </vxe-tip>
        <!--调用读取文件-->
        <vxe-tip status="success" :title="$t('app.compTips.uploadGlobalReadFileD12')">
          <div>调用读取文件：VxeUI.readFile({</div>
          <div>multiple?: boolean</div>
          <div>types?: string[]</div>
          <div>})</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
