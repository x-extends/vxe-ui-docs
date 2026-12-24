<template>
  <div>
    <CodeLight path="tree/drag/dragMethod/Demo1">
      <template #tip>
        <!--拖拽拦截-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragDragMethod')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="dragStartMethod" /> 可以自定义处理拖拽开始时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/drag/dragMethod/Demo2" preview-path="/resource/docsImg/tree_drag_drag_method.gif">
      <template #tip>
        <!--拖拽结束确认-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeDragDragMethodD21')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="dragEndMethod" /> 可以自定义处理拖拽结束时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
