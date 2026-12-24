<template>
  <div>
    <CodeLight path="gantt/split/showCollapse/Demo1">
      <template #tip>
        <!--允许折叠面板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskSplitShowCollapse')">
          <div>通过设置 <ApiLink name="gantt" prop="task-split-config" />.<ApiLink name="gantt" prop="enabled" /> 设置是否允许折叠面板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
