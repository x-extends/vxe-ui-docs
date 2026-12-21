<template>
  <div>
    <CodeLight path="date-range-picker/datetime/valueFormat/Demo1">
      <template #tip>
        <!--自定义格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeValueFormat')">
          <div>显示时分，通过 <ApiLink name="date-range-picker" prop="value-format" />、<ApiLink name="date-range-picker" prop="label-format" /> 指定格式化</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/datetime/valueFormat/Demo2">
      <template #tip>
        <!--只显示小时-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatetimeValueFormatD21')">
          <div>通过 <ApiLink name="date-range-picker" prop="value-format" /> 设置值格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
