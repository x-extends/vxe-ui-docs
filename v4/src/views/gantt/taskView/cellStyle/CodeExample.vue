<template>
  <div>
    <CodeLight path="gantt/taskView/cellStyle/Demo1">
      <template #tip>
        <!--单元格样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskViewCellStyle')">
          <div>通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="viewStyle" />.<ApiLink name="gantt" prop="cellStyle" /> 设置任务视图单元格样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
