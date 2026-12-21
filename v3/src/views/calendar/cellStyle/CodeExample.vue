<template>
  <div>
    <CodeLight path="calendar/cellStyle/Demo1">
      <template #tip>
        <!--自定义样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarCellStyle')">
          <div>通过 <ApiLink name="calendar" prop="cell-style" /> 自定义单元格样式，示例中将每月 15 日和 20 日的单元格标记为不同背景色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
