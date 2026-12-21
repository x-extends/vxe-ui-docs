<template>
  <div>
    <CodeLight path="date-picker/date/editable/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="禁用输入">
          <div>通过设置 <ApiLink name="date-picker" prop="editable" /> 设置是否允许输入日期</div>
        </vxe-tip>
        <vxe-tip status="error" title="小提示">
          <div>该参数是禁止在输入框手动输入日期，并非只读效果</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/date/editable/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="同步关闭下拉面板">
          <div>如果希望同时关闭下拉面板选择，可以通过 <ApiLink name="date-picker" prop="popup-config" />.<ApiLink name="date-picker" prop="enabled" /> 来关闭日期面板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
