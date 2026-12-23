<template>
  <div>
    <CodeLight path="list/menu/visibleMethod/Demo1">
      <template #tip>
        <!--权限控制-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listMenuVisibleMethod')">
          <div>通过 <ApiLink name="list" prop="menu-config" />.<ApiLink name="list" prop="visibleMethod" /> 根据当前行动态调整菜单项的 disabled 与 visible，可以精确控制每一行的菜单显示隐藏与禁用，示例中根据行数据判断是否禁用「新增」「审批」以及是否显示「通过」「更多操作」</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
