<template>
  <div>
    <CodeLight path="gantt/colResizable/allColumnDrag/Demo1">
      <template #tip>
        <!--所有单元格可拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttColResizableAllColumnDrag')">
          <div>通过 <ApiLink name="gantt" prop="resizable-config" />.<ApiLink name="gantt" prop="isAllColumnDrag" /> 启用所有单元格允许拖拽调整列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
