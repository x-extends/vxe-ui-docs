<template>
  <div>
    <CodeLight path="date-range-picker/date/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDateTrigger')">
          <div>通过设置 <ApiLink name="date-range-picker" prop="popup-config" />.<ApiLink name="date-range-picker" prop="trigger" /> 设置下拉面板的触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
