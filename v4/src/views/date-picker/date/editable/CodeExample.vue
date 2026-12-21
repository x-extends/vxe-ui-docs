<template>
  <div>
    <CodeLight path="date-picker/date/editable/Demo1">
      <template #tip>
        <!--禁用输入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDateEditable')">
          <div>通过设置 <ApiLink name="date-picker" prop="editable" /> 设置是否允许输入日期</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.datePickerDateEditableD12')">
          <div>该参数是禁止在输入框手动输入日期，并非只读效果</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/date/editable/Demo2">
      <template #tip>
        <!--同步关闭下拉面板-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDateEditableD21')">
          <div>如果希望同时关闭下拉面板选择，可以通过 <ApiLink name="date-picker" prop="popup-config" />.<ApiLink name="date-picker" prop="enabled" /> 来关闭日期面板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
