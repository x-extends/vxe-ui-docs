<template>
  <div>
    <CodeLight path="tree/drag/toChildDrag/Demo1" preview-path="/resource/docsImg/tree_drag_to_child_drag.gif">
      <template #tip>
        <!--拖拽转成子节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragToChildDrag')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isToChildDrag" /> 启用便捷拖拽成子节点，拖拽的同时按住 Ctrl 键可以自动拖放到该节点的子级</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeDragToChildDragD12')">
          <div>拖拽功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
