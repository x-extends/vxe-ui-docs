<template>
  <div>
    <CodeLight path="gantt/taskBar/showTooltip/Demo1">
      <template #tip>
        <!--提示信息-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskBarShowTooltip')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-config" />.<ApiLink name="gantt" prop="showTooltip" /> 显示任务提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
