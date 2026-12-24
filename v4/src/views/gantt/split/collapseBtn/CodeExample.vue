<template>
  <div>
    <CodeLight path="gantt/split/collapseBtn/Demo1">
      <template #tip>
        <!--显示折叠按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskSplitCollapseBtn')">
          <div>通过设置 <ApiLink name="gantt" prop="task-split-config" />.<ApiLink name="gantt" prop="showCollapseTableButton" />, <ApiLink name="gantt" prop="task-split-config" />.<ApiLink name="gantt" prop="showCollapseTaskButton" /> 设置是否显示折叠按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
