<template>
  <div>
    <CodeLight path="date-range-picker/datetime/template/left/Demo1">
      <template #tip>
        <!--自定义左侧模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeTemplateLeft')">
          <div>通过自定义插槽实现左侧内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
