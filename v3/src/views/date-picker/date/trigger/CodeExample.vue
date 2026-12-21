<template>
  <div>
    <CodeLight path="date-picker/date/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDateTrigger')">
          <div>通过设置 <ApiLink name="date-picker" prop="popup-config" />.<ApiLink name="date-picker" prop="trigger" /> 设置下拉面板的触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
