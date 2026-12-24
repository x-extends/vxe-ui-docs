<template>
  <div>
    <CodeLight path="tree/drag/selfToChildDrag/Demo1">
      <template #tip>
        <!--自己拖拽给自己子级-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragSelfToChildDrag')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isSelfToChildDrag" /> 启用允许自己拖拽给自己的子级</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeDragSelfToChildDragD12')">
          <div>拖拽功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
