<template>
  <div>
    <CodeLight path="gantt/subview/showOverview/Demo1">
      <template #tip>
        <!--是否显示总览任务-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeSubviewShowOverview')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-subview-config" />.<ApiLink name="gantt" prop="showOverview" /> 设置是否任务总览，当子任务被展开后自动显示任务总览</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
