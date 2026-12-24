<template>
  <div>
    <CodeLight path="tree/drag/lazy/Demo1" preview-path="/resource/docsImg/tree_drag_lazy1.gif">
      <template #tip>
        <!--懒加载-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragLazy')">
          <div>配合懒加载实现任意层级拖拽排序</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.treeDragLazyD12')">
          <div>拖拽功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
        <!--说明-->
        <vxe-tip status="success" :title="$t('app.compTips.treeDragLazyD13')">
          <div>当启用 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isToChildDrag" /> 允许拖拽到子节点时，懒加载的行默认需要先展开过后才允许拖拽</div>
          <div>如果需要启用允许拖拽到未被懒加载的节点，可以通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isAutoLazyLoadToChild" /> 或 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isAutoExpandToChild" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/drag/lazy/Demo2" preview-path="/resource/docsImg/tree_drag_lazy2.gif">
      <template #tip>
        <!--自动展开子级-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeDragLazyD21')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isAutoExpandToChild" /> 设置在拖拽到子级时自动展开父级，如果是懒加载行则自动触发加载</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
