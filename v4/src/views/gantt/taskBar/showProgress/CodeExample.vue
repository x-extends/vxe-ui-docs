<template>
  <div>
    <CodeLight path="gantt/taskBar/showProgress/Demo1">
      <template #tip>
        <!--显示进度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskBarShowProgress')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-config" />.<ApiLink name="gantt" prop="showProgress" /> 显示任务进度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
