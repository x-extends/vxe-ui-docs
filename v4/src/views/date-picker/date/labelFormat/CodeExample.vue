<template>
  <div>
    <CodeLight path="date-picker/date/labelFormat/Demo1">
      <template #tip>
        <!--显示值格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDateLabelFormat')">
          <div>通过 <ApiLink name="date-picker" prop="label-format" />="dd/MM/yyyy" 设置自定义显示的格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
