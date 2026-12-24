<template>
  <div>
    <CodeLight path="tree/drag/peerDrag/Demo1">
      <template #tip>
        <!--同层级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragPeerDrag')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isPeerDrag" /> 启用同层级拖拽</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeDragPeerDragD12')">
          <div>拖拽功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
