<template>
  <div>
    <CodeLight path="gantt/rowDrag/manual/Demo1" preview-path="/resource/docsImg/gantt_row_drag_manual.gif">
      <template #tip>
        <!--手动移动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragManual')">
          <div>通过调用 <ApiLink name="gantt" prop="moveRowTo" /> 方法来手动移动行的顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
