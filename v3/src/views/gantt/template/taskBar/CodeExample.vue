<template>
  <div>
    <CodeLight path="gantt/template/taskBar/Demo1">
      <template #tip>
        <!--自定义任务条模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTemplateTaskBar')">
          <div>通过设置 <ApiLink name="gantt" prop="taskBar" /> 插槽来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
