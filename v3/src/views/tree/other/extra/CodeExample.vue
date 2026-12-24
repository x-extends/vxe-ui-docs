<template>
  <div>
    <CodeLight path="tree/other/extra/Demo1">
      <template #tip>
        <!--实现右侧下拉按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeOtherExtra')">
          <div>通过 extra 插槽自定义节点右侧的显示内容，示例中在节点右侧放置了带下拉菜单的按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
