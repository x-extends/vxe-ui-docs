<template>
  <div>
    <CodeLight path="tree-select/scroll/basics/Demo1">
      <template #tip>
        <!--纵向虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectScrollBasics')">
          <div>支持流畅的加载大量数据</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.treeSelectScrollBasicsD12')">
          <div>由于是可视区渲染，所以可能会造成视觉上宽度忽长忽短，建议设置 <ApiLink name="tree-select" prop="popup-config" /> 宽度以保持最佳视觉体验</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
