<template>
  <div>
    <CodeLight path="gantt/milestone/iconStyle/Demo1">
      <template #tip>
        <!--图标状态样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttMilestoneIconStyle')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-milestone-config" />.iconStyle 自定义图标样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
