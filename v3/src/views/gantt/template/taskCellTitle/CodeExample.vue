<template>
  <div>
    <CodeLight path="gantt/template/taskCellTitle/Demo1">
      <template #tip>
        <!--自定义任务视图标题模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTemplateTaskCellTitle')">
          <div>通过 task-cell-title 插槽自定义任务视图单元格标题</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
