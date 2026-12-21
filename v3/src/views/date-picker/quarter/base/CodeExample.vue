<template>
  <div>
    <CodeLight path="date-picker/quarter/base/Demo1">
      <template #tip>
        <!--绑定值格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerQuarterBase')">
          <div>季度类型，设置 <ApiLink name="date-picker" prop="type" />=quarter，默认是 string 类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/quarter/base/Demo2">
      <template #tip>
        <!--Date 类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerQuarterBaseD21')">
          <div>通过 <ApiLink name="date-picker" prop="value-format" />="date" 设置为 Date 类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/quarter/base/Demo3">
      <template #tip>
        <!--时间戳类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerQuarterBaseD31')">
          <div>通过 <ApiLink name="date-picker" prop="value-format" />="timestamp" 设置为 number 时间戳</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
