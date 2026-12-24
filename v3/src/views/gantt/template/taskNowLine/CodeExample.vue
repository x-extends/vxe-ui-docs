<template>
  <div>
    <CodeLight path="gantt/template/taskNowLine/Demo1">
      <template #tip>
        <!--自定义此刻线模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTemplateTaskNowLine')">
          <div>通过设置 <ApiLink name="gantt" prop="taskNowLine" /> 插槽来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
