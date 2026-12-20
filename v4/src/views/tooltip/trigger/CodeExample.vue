<template>
  <div>
    <CodeLight path="tooltip/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>默认 Hover 触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tooltip/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="点击触发">
          <div>通过 <ApiLink name="tooltip" prop="trigger" /> 设置触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
