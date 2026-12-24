<template>
  <div>
    <CodeLight path="gantt/rowDrag/dragMethod/Demo1">
      <template #tip>
        <!--拖拽拦截-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragDragMethod')">
          <div>通过 <ApiLink name="gantt" prop="row-drag-config" />.<ApiLink name="gantt" prop="dragStartMethod" /> 可以自定义处理拖拽开始时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/rowDrag/dragMethod/Demo2">
      <template #tip>
        <!--拖拽拦截-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttRowDragDragMethodD21')">
          <div>通过 <ApiLink name="gantt" prop="row-drag-config" />.<ApiLink name="gantt" prop="dragEndMethod" /> 可以自定义处理拖拽结束时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
