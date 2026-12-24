<template>
  <div>
    <CodeLight path="tree-select/menu/basics/Demo1">
      <template #tip>
        <!--配置菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectMenuBasics')">
          <div>通过 <ApiLink name="tree-select" prop="menu-config" />.<ApiLink name="tree-select" prop="options" /> 来配置右键菜单</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
