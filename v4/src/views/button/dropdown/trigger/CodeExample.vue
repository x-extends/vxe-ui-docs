<template>
  <div>
    <CodeLight path="button/dropdown/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>Hover 方式触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="点击方式触发">
          <div>通过 <ApiLink name="button" prop="trigger" /> 设置触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/trigger/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="手动方式触发">
          <div>通过 <ApiLink name="button" prop="trigger" /> 设置触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
