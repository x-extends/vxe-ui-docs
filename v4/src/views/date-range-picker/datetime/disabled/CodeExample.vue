<template>
  <div>
    <CodeLight path="date-range-picker/datetime/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeDisabled')">
          <div>通过 <ApiLink name="date-range-picker" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
