<template>
  <div>
    <CodeLight path="date-picker/datetime/editable/Demo1">
      <template #tip>
        <!--禁用输入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeEditable')">
          <div>通过设置 <ApiLink name="date-picker" prop="editable" /> 设置是否允许输入日期</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
