<template>
  <div>
    <CodeLight path="list/menu/icon/Demo1">
      <template #tip>
        <!--前缀与后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listMenuIcon')">
          <div>通过菜单项的 <ApiLink name="list" prop="menu-config" />.<ApiLink name="list" prop="options" /> 配置项中的 prefixIcon 设置前缀图标，示例中为各菜单项设置了前缀图标，后缀图标可通过 suffixIcon 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
