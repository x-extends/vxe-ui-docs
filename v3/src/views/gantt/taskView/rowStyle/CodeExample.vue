<template>
  <div>
    <CodeLight path="gantt/taskView/rowStyle/Demo1">
      <template #tip>
        <!--行样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskViewRowStyle')">
          <div>通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="viewStyle" />.<ApiLink name="gantt" prop="rowStyle" /> 设置任务视图行样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
