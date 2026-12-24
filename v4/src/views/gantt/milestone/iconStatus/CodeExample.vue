<template>
  <div>
    <CodeLight path="gantt/milestone/iconStatus/Demo1">
      <template #tip>
        <!--图标状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttMilestoneIconStatus')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-milestone-config" />.iconStatus 图标状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/milestone/iconStatus/Demo2">
      <template #tip>
        <!--每个任务单独自定义图标状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttMilestoneIconStatusD21')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-milestone-config" />.<code>iconStatus</code> 方法根据任务行数据单独返回图标状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
