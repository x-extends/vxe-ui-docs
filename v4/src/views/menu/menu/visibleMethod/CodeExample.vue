<template>
  <div>
    <CodeLight path="menu/menu/visibleMethod/Demo1">
      <template #tip>
        <!--权限控制-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuMenuVisibleMethod')">
          <div>通过 <ApiLink name="menu" prop="menu-config" />.<ApiLink name="menu" prop="visibleMethod" /> | <ApiLink name="menu" prop="visible" /> | <ApiLink name="menu" prop="disabled" /> 属性来控制菜单选项的操作权限，可以精确到每一个选项的显示隐藏与禁用控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
