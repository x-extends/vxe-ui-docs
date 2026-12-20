<template>
  <div>
    <CodeLight path="tree/base/size/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">默认尺寸</vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">
          设置 <ApiLink name="tree" prop="size" /> 为 medium
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">
          设置 <ApiLink name="tree" prop="size" /> 为 small
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">
          设置 <ApiLink name="tree" prop="size" /> 为 mini
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
