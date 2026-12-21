<template>
  <div>
    <CodeLight path="date-range-picker/date/disabledMethod/Demo1">
      <template #tip>
        <!--禁用指定日期-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDateDisabledMethod')">
          <div>通过设置 <ApiLink name="date-range-picker" prop="disabled-method" /> 限制指定日期范围外的任意日期</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/date/disabledMethod/Demo2">
      <template #tip>
        <!--限制只能选择周五-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDateDisabledMethodD21')">
          <div>通过 <ApiLink name="date-range-picker" prop="disabled-method" /> 开启禁用方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
