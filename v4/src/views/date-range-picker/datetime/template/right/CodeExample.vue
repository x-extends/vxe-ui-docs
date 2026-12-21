<template>
  <div>
    <CodeLight path="date-range-picker/datetime/template/right/Demo1">
      <template #tip>
        <!--自定义右侧模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeTemplateRight')">
          <div>通过自定义插槽实现右侧内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
