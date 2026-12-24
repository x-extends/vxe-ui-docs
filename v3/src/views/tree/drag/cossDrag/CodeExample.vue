<template>
  <div>
    <CodeLight path="tree/drag/cossDrag/Demo1" preview-path="/resource/docsImg/tree_drag_coss_drag.gif">
      <template #tip>
        <!--跨层级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragCossDrag')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isCrossDrag" /> 启用跨层级拖拽</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeDragCossDragD12')">
          <div>拖拽功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
