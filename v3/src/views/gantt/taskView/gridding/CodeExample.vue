<template>
  <div>
    <CodeLight path="gantt/taskView/gridding/Demo1">
      <template #tip>
        <!--网格样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskViewGridding')">
          <div>通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="gridding" />.<ApiLink name="gantt" prop="leftSpacing" />、<ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="gridding" />.<ApiLink name="gantt" prop="rightSpacing" /> 设置网格的左右间隔列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
