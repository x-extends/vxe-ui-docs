<template>
  <div>
    <CodeLight path="gantt/rowResizable/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowResizableFixed')">
          <div>在冻结列场景下仍可拖拽调整行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
