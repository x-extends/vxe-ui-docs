<template>
  <div>
    <CodeLight path="gantt/rowDrag/tree/cossDrag/Demo1">
      <template #tip>
        <!--跨层级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragTreeCossDrag')">
          <div>通过 <ApiLink name="gantt" prop="row-drag-config" />.<ApiLink name="gantt" prop="isCrossDrag" /> 启用跨层级拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
