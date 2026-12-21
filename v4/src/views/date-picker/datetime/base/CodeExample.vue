<template>
  <div>
    <CodeLight path="date-picker/datetime/base/Demo1">
      <template #tip>
        <!--绑定值格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeBase')">
          <div>日期带时间类型，设置 <ApiLink name="date-picker" prop="type" />=datetime，默认是 string 类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/base/Demo2">
      <template #tip>
        <!--Date 类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeBaseD21')">
          <div>通过 <ApiLink name="date-picker" prop="value-format" />="date" 设置为 Date 类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/base/Demo3">
      <template #tip>
        <!--时间戳类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeBaseD31')">
          <div>通过 <ApiLink name="date-picker" prop="value-format" />="timestamp" 设置为 number 时间戳</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/base/Demo4">
      <template #tip>
        <!--自定义格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeBaseD41')">
          <div>通过 <ApiLink name="date-picker" prop="value-format" />="dd/MM/yyyy HH:mm:ss" 设置自定义的格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
