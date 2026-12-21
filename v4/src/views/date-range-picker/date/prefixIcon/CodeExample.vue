<template>
  <div>
    <CodeLight path="date-range-picker/date/prefixIcon/Demo1">
      <template #tip>
        <!--自定义前缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatePrefixIcon')">
          <div>通过 <ApiLink name="date-range-picker" prop="prefix-icon" /> 设置前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/date/prefixIcon/Demo2">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatePrefixIconD21')">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
