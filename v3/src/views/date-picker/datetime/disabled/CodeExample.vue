<template>
  <div>
    <CodeLight path="date-picker/datetime/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeDisabled')">
          <div>通过 <ApiLink name="date-picker" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
