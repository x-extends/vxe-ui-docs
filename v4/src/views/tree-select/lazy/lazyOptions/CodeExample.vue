<template>
  <div>
    <CodeLight path="tree-select/lazy/lazyOptions/Demo1">
      <template #tip>
        <!--处理回显-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectLazyLazyOptions')">
          <div>当启用懒加载由于数据未被加载无法回显，可以通过设置 <ApiLink name="tree-select" prop="lazy-options" /> 来将指定节点放入用来回显</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
