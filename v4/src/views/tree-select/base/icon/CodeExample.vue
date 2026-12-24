<template>
  <div>
    <CodeLight path="tree-select/base/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectBaseIcon')">
          <div>通过自定义插槽实现图标，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
