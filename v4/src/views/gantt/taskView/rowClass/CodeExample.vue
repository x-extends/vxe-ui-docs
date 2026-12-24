<template>
  <div>
    <CodeLight path="gantt/taskView/rowClass/Demo1">
      <template #tip>
        <!--行附加 className-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskViewRowClass')">
          <div>通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="viewStyle" />.<ApiLink name="gantt" prop="rowClassName" /> 设置任务视图行附加 className</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
