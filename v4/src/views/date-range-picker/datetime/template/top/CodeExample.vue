<template>
  <div>
    <CodeLight path="date-range-picker/datetime/template/top/Demo1">
      <template #tip>
        <!--自定义顶部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeTemplateTop')">
          <div>通过自定义插槽实现顶部内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
