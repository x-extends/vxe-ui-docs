<template>
  <div>
    <CodeLight path="upload/file/autoHidden/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自动隐藏上传按钮">
          <div>自动隐藏按钮，通过参数 <ApiLink name="upload" prop="auto-hidden-button" /> 启用，当达到最大数量时，自动隐藏上传按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
