<template>
  <div>
    <CodeLight path="date-range-picker/datetime/disabledOpt/Demo1">
      <template #tip>
        <!--禁用时间选项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeDisabledOpt')">
          <div>通过 <ApiLink name="date-range-picker" prop="time-config" />.<ApiLink name="date-range-picker" prop="hourDisabledMethod" />，<ApiLink name="date-range-picker" prop="time-config" />.<ApiLink name="date-range-picker" prop="minuteDisabledMethod" />，<ApiLink name="date-range-picker" prop="time-config" />.<ApiLink name="date-range-picker" prop="secondDisabledMethod" /> 来禁用时间列表选项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
