<template>
  <div>
    <CodeLight path="gantt/taskView/cellWidth/Demo1">
      <template #tip>
        <!--单元格宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskViewCellWidth')">
          <div>通过设置 <ApiLink name="gantt" prop="taskViewConfig" />.<ApiLink name="gantt" prop="viewStyle" />.<ApiLink name="gantt" prop="cellWidth" /> 设置任务视图单元格宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
