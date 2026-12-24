<template>
  <div>
    <CodeLight path="gantt/template/taskBarTip/Demo1">
      <template #tip>
        <!--自定义任务条提示模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTemplateTaskBarTip')">
          <div>通过设置 <ApiLink name="gantt" prop="taskBarTooltip" /> 插槽来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
