<template>
  <div>
    <CodeLight path="date-picker/datetime/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="绑定值">
          <div>日期带时间类型，设置 <ApiLink name="date-picker" prop="type" />=datetime，默认是 string 类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="Date 类型">
          <div>通过 <ApiLink name="date-picker" prop="value-format" />="date" 设置为 Date 类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/base/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="时间戳类型">
          <div>通过 <ApiLink name="date-picker" prop="value-format" />="timestamp" 设置为 number 时间戳</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/base/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="自定义格式">
          <div>通过 <ApiLink name="date-picker" prop="value-format" />="dd/MM/yyyy HH:mm:ss" 设置自定义的格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
