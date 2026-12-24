<template>
  <div>
    <CodeLight path="tree/menu/basics/Demo1">
      <template #tip>
        <!--配置菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeMenuBasics')">
          <div>通过 <ApiLink name="tree" prop="menu-config" />.<ApiLink name="tree" prop="options" /> 来配置右键菜单，通过 <ApiLink name="tree" prop="menu-click" /> 事件监听菜单的点击</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
