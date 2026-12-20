<template>
  <div>
    <CodeLight path="gantt/radio/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="单元格触发">
          <div>单元格触发，通过 <ApiLink name="gantt" prop="radio-config" />.<ApiLink name="gantt" prop="trigger" /> 指定触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/radio/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="点击行触发">
          <div>点击行触发</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
