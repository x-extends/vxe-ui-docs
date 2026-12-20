<template>
  <div>
    <CodeLight path="tree/drag/selfToChildDrag/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自己拖拽给自己子级">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isSelfToChildDrag" /> 启用允许自己拖拽给自己的子级</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>拖拽功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
