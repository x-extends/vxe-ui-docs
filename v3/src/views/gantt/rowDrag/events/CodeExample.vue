<template>
  <div>
    <CodeLight path="gantt/rowDrag/events/Demo1">
      <template #tip>
        <!--拖拽事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragEvents')">
          <div>通过 <ApiLink name="gantt" prop="row-dragstart" />、<ApiLink name="gantt" prop="row-dragend" /> 等事件监听拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
