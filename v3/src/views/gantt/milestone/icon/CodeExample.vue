<template>
  <div>
    <CodeLight path="gantt/milestone/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttMilestoneIcon')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-milestone-config" />.icon 自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/milestone/icon/Demo2">
      <template #tip>
        <!--每个任务单独自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttMilestoneIconD21')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-milestone-config" />.<code>icon</code> 方法根据任务行数据单独返回每个任务的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
