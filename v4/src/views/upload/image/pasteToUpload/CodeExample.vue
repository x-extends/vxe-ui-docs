<template>
  <div>
    <CodeLight path="upload/image/pasteToUpload/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="粘贴上传">
          <div>通过参数 <ApiLink name="upload" prop="paste-to-upload" /> 开启粘贴上传功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/image/pasteToUpload/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示更多">
          <div>通过 <ApiLink name="upload" prop="paste-to-upload" /> 设置粘贴上传</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
