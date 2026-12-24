<template>
  <div>
    <CodeLight path="gantt/edit/tableCell/Demo1">
      <template #tip>
        <!--编辑表格单元格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEditTableCell')">
          <div>支持直接编辑表格单元格，修改后会同步更新右侧任务条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
