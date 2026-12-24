<template>
  <div>
    <CodeLight path="gantt/rowDrag/tree/peerDrag/Demo1">
      <template #tip>
        <!--同层级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragTreePeerDrag')">
          <div>通过 <ApiLink name="gantt" prop="row-drag-config" />.<ApiLink name="gantt" prop="isPeerDrag" /> 启用同层级拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
