<template>
  <div>
    <CodeLight path="gantt/taskBar/template/taskBar/Demo1">
      <template #tip>
        <!--自定义任务条内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskBarTemplateTaskBar')">
          <div>通过 task-bar 插槽自定义任务条内容，可以展示负责人、进度等更多信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
