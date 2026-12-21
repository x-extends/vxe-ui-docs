<template>
  <div>
    <CodeLight path="date-picker/week/template/top/Demo1">
      <template #tip>
        <!--自定义顶部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerWeekTemplateTop')">
          <div>通过自定义插槽实现顶部内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
