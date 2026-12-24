<template>
  <div>
    <CodeLight path="gantt/subview/template/taskBarOverview/Demo1">
      <template #tip>
        <!--任务条总览模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeSubviewTemplateTaskBarOverview')">
          <div>通过设置 <ApiLink name="gantt" prop="taskBarOverview" /> 插槽来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
