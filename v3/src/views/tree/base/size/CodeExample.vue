<template>
  <div>
    <CodeLight path="tree/base/size/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">
          <div>默认尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">
          <div>设置 <ApiLink name="tree" prop="size" /> 为 medium</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">
          <div>设置 <ApiLink name="tree" prop="size" /> 为 small</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">
          <div>设置 <ApiLink name="tree" prop="size" /> 为 mini</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
