<template>
  <div>
    <CodeLight path="date-picker/date/prefixIcon/Demo1">
      <template #tip>
        <!--自定义前缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatePrefixIcon')">
          <div>通过 <ApiLink name="date-picker" prop="prefix-icon" /> 设置前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/date/prefixIcon/Demo2">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatePrefixIconD21')">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
