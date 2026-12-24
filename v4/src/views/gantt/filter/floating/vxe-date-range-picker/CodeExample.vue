<template>
  <div>
    <CodeLight path="gantt/filter/floating/vxe-date-range-picker/Demo1">
      <template #tip>
        <!--VxeDateRangePicker-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterFloatingVxeDateRangePicker')">
          <div>通过 <ApiLink name="gantt" prop="floating-filter-config" /> 开启浮动筛选，使用 <code>vxe-date-range-picker</code> 作为筛选输入组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
