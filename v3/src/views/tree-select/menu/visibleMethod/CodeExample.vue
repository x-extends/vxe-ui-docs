<template>
  <div>
    <CodeLight path="tree-select/menu/visibleMethod/Demo1">
      <template #tip>
        <!--权限控制-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectMenuVisibleMethod')">
          <div>通过 <ApiLink name="tree-select" prop="menu-config" />.<ApiLink name="tree-select" prop="visibleMethod" /> | <ApiLink name="tree-select" prop="visible" /> | <ApiLink name="tree-select" prop="disabled" /> 属性来控制菜单选项的操作权限，可以精确到每一个节点的显示隐藏与禁用控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
