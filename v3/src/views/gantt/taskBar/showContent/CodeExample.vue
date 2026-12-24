<template>
  <div>
    <CodeLight path="gantt/taskBar/showContent/Demo1">
      <template #tip>
        <!--显示标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskBarShowContent')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-config" />.<ApiLink name="gantt" prop="showContent" /> 显示任务内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/taskBar/showContent/Demo2">
      <template #tip>
        <!--显示标题-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTaskBarShowContentD21')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-config" />.<ApiLink name="gantt" prop="contentMethod" /> 自定义任务内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
