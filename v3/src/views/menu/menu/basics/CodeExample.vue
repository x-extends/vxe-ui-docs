<template>
  <div>
    <CodeLight path="menu/menu/basics/Demo1">
      <template #tip>
        <!--配置菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuMenuBasics')">
          <div>通过 <ApiLink name="menu" prop="menu-config" />.<ApiLink name="menu" prop="options" /> 来配置右键菜单</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
