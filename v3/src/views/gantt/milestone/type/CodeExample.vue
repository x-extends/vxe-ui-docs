<template>
  <div>
    <CodeLight path="gantt/milestone/type/Demo1">
      <template #tip>
        <!--里程碑配置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttMilestoneType')">
          <div>里程碑类型，使用 type='milestone' 来定义，通常用于更好的标识和追踪项目关键节点，与普通任务的区别是通常以一个菱形图标表示，而不是时间跨度的任务条。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
