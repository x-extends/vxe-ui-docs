<template>
  <div>
    <CodeLight path="list/menu/basics/Demo1">
      <template #tip>
        <!--配置菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listMenuBasics')">
          <div>通过 <ApiLink name="list" prop="menu-config" />.<ApiLink name="list" prop="options" /> 配置右键菜单，点击菜单项会触发 <ApiLink name="list" prop="menu-click" /> 事件，示例中点击菜单项后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
