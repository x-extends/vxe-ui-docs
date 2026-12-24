<template>
  <div>
    <CodeLight path="tree/drag/cossTree/Demo1" preview-path="/resource/docsImg/tree_drag_coss_tree.gif">
      <template #tip>
        <!--跨树拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragCossTree')">
          <div><ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isCrossTreeDrag" /> 启用跨树组件、多树组件互相拖拽</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeDragCossTreeD12')">
          <div>拖拽功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
