<template>
  <div>
    <CodeLight path="tree/lazy/loadMethod/Demo1" preview-path="/resource/docsImg/tree_lazy_load_method.gif">
      <template #tip>
        <!--懒加载子节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeLazyLoadMethod')">
          <div>通过 <ApiLink name="tree" prop="lazy" /> 和 <ApiLink name="tree" prop="has-child-field" /> 指定当前节点是否使用异步加载，当点击展开时会自动调用 <ApiLink name="tree" prop="load-method" /> 去加载子节点</div>
        </vxe-tip>
        <!--异步加载-->
        <vxe-tip status="success" :title="$t('app.compTips.treeLazyLoadMethodD12')">
          <div>当节点被勾选时，异步加载后的子节点也会被自动选中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
