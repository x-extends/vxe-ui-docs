<template>
  <div>
    <CodeLight path="steps/status/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="状态颜色">
          <div>通过 <ApiLink name="steps" prop="status" /> 自定义每个步骤的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="steps/status/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="步骤序号">
          <div>通过 <ApiLink name="steps" prop="show-number" /> 显示步骤序号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="steps/status/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="状态图标">
          <div>通过 <ApiLink name="steps" prop="show-icon" /> 显示状态图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
