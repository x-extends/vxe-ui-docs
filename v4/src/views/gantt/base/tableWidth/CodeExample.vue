<template>
  <div>
    <CodeLight path="gantt/base/tableWidth/Demo1">
      <template #tip>
        <!--表格宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseTableWidth')">
          <div>通过表格宽度配置调整左侧表格区域，任务视图区域会自动适配剩余宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
