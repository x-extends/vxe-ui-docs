<template>
  <div>
    <CodeLight path="gantt/taskView/border/Demo1">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskViewBorder')">
          <div>通过设置 <ApiLink name="gantt" prop="taskViewConfig" />.<ApiLink name="gantt" prop="tableStyle" />.<ApiLink name="gantt" prop="border" /> 或 <ApiLink name="gantt" prop="taskViewConfig" />.<ApiLink name="gantt" prop="viewStyle" />.<ApiLink name="gantt" prop="border" /> 单独设置表格和任务视图的边框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/taskView/border/Demo2">
      <template #tip>
        <!--仅显示横向边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTaskViewBorderD21')">
          <div>通过 <ApiLink name="gantt" prop="taskViewConfig" />.<ApiLink name="gantt" prop="viewStyle" />.<ApiLink name="gantt" prop="border" /> 设置任务视图仅显示横向边框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
