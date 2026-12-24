<template>
  <div>
    <CodeLight path="tree/menu/visibleMethod/Demo1">
      <template #tip>
        <!--权限控制-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeMenuVisibleMethod')">
          <div>通过 <ApiLink name="tree" prop="menu-config" />.<ApiLink name="tree" prop="visibleMethod" /> | <ApiLink name="tree" prop="visible" /> | <ApiLink name="tree" prop="disabled" /> 属性来控制菜单选项的操作权限，可以精确到每一个节点的显示隐藏与禁用控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
