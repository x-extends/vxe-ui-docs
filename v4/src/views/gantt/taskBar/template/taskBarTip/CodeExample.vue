<template>
  <div>
    <CodeLight path="gantt/taskBar/template/taskBarTip/Demo1">
      <template #tip>
        <!--自定义任务条提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskBarTemplateTaskBarTip')">
          <div>通过设置 <ApiLink name="gantt" prop="taskBarTooltip" /> 插槽来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
