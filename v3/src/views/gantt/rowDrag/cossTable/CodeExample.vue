<template>
  <div>
    <CodeLight path="gantt/rowDrag/cossTable/Demo1" preview-path="/resource/docsImg/gantt_row_drag_coss_table.gif">
      <template #tip>
        <!--跨表拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragCossTable')">
          <div><ApiLink name="gantt" prop="row-drag-config" />.<ApiLink name="gantt" prop="isCrossTableDrag" /> 启用跨表格、多表格互相拖拽。内置强大的 CRUD 管理器，可以轻松分析出数据的操作分布情况</div>
        </vxe-tip>
        <!--跨表拖拽需要确保数据主键不重复-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttRowDragCossTableD12')">
          <div>跨表拖拽需要确保数据主键不重复，通过 <ApiLink name="gantt" prop="row-config" />.<ApiLink name="gantt" prop="keyField" /> 指定主键字段名</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
