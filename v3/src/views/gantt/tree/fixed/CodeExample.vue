<template>
  <div>
    <CodeLight path="gantt/tree/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeFixed')">
          <div>子任务与冻结列同时使用，左侧冻结序号列和任务名称列，右侧冻结日期列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
