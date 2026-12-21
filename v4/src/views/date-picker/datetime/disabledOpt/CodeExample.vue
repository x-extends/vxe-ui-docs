<template>
  <div>
    <CodeLight path="date-picker/datetime/disabledOpt/Demo1">
      <template #tip>
        <!--禁用时间选项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeDisabledOpt')">
          <div>通过 <ApiLink name="date-picker" prop="time-config" />.<ApiLink name="date-picker" prop="hourDisabledMethod" />，<ApiLink name="date-picker" prop="time-config" />.<ApiLink name="date-picker" prop="minuteDisabledMethod" />，<ApiLink name="date-picker" prop="time-config" />.<ApiLink name="date-picker" prop="secondDisabledMethod" /> 来禁用时间列表选项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
