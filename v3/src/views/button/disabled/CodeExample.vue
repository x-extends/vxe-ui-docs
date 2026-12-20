<template>
  <div>
    <CodeLight path="button/disabled/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="禁用状态">
          <div>通过 <ApiLink name="button" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/disabled/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="下拉按钮的禁用状态">
          <div>通过 <ApiLink name="button" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
