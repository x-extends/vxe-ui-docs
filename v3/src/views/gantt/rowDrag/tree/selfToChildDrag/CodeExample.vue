<template>
  <div>
    <CodeLight path="gantt/rowDrag/tree/selfToChildDrag/Demo1">
      <template #tip>
        <!--自己拖拽给自己子级-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragTreeSelfToChildDrag')">
          <div>通过 <ApiLink name="gantt" prop="row-drag-config" />.<ApiLink name="gantt" prop="isSelfToChildDrag" /> 启用允许自己拖拽给自己的子级</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
