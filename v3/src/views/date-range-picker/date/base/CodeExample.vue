<template>
  <div>
    <CodeLight path="date-range-picker/date/base/Demo1">
      <template #tip>
        <!--绑定值格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDateBase')">
          <div>绑定值，默认 string 类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/date/base/Demo2">
      <template #tip>
        <!--Date 类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDateBaseD21')">
          <div>通过 <ApiLink name="date-range-picker" prop="value-format" />="date" 设置为 Date 类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/date/base/Demo3">
      <template #tip>
        <!--时间戳类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDateBaseD31')">
          <div>通过 <ApiLink name="date-range-picker" prop="value-format" />="timestamp" 设置为 number 时间戳</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/date/base/Demo4">
      <template #tip>
        <!--自定义格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDateBaseD41')">
          <div>通过 <ApiLink name="date-range-picker" prop="value-format" />="dd/MM/yyyy" 设置自定义的格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
