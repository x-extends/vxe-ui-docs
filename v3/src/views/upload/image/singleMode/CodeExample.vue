<template>
  <div>
    <CodeLight path="upload/image/singleMode/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="唯一值模式">
          <div>默认情况下绑定的值是数组，可以通过设置 <ApiLink name="upload" prop="single-mode" /> 设置唯一值模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/image/singleMode/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自动隐藏按钮">
          <div>通过 <ApiLink name="upload" prop="single-mode" /> 设置自动隐藏按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
