<template>
  <div>
    <CodeLight path="tree/drag/cossTree/Demo1" preview-path="/resource/docsImg/tree_drag_coss_tree.gif">
      <template #tip>
        <vxe-tip status="primary" title="跨树拖拽">
          <div><ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isCrossTreeDrag" /> 启用跨树组件、多树组件互相拖拽</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>拖拽功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
