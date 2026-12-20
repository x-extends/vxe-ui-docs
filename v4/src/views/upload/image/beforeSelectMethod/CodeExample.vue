<template>
  <div>
    <CodeLight path="upload/image/beforeSelectMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="阻止上传">
          <div>通过 <ApiLink name="upload" prop="before-select-method" /> 设置选择前方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
