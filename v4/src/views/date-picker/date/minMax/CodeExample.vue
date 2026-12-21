<template>
  <div>
    <CodeLight path="date-picker/date/minMax/Demo1">
      <template #tip>
        <!--限制日期范围-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDateMinMax')">
          <div>通过设置 <ApiLink name="date-picker" prop="start-date" /> 与 <ApiLink name="date-picker" prop="end-date" /> 来限制日期可选范围</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
