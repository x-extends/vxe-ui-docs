<template>
  <div>
    <CodeLight path="list/menu/disabled/Demo1">
      <template #tip>
        <!--是否禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listMenuDisabled')">
          <div>通过菜单项的 <ApiLink name="list" prop="menu-config" />.<ApiLink name="list" prop="options" /> 配置项中的 disabled 设置是否禁用，示例中部分菜单项被禁用，无法点击</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
