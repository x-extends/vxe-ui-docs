<template>
  <div>
    <CodeLight path="tree-select/lazy/multiple/Demo1">
      <template #tip>
        <!--多选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectLazyMultiple')">
          <div>通过 <ApiLink name="tree-select" prop="multiple" /> 启用多选</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeSelectLazyMultipleD12')">
          <div>需要注意懒加载是无法回显的，当选择的数据未被加载时将无法显示，仅支持 <ApiLink name="tree-select" prop="option-props" />.value 和 <ApiLink name="tree-select" prop="option-props" />.label 相同时可以使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
