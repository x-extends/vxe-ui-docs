<template>
  <div>
    <CodeLight path="list/menu/visible/Demo1">
      <template #tip>
        <!--是否显示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listMenuVisible')">
          <div>通过菜单项的 <ApiLink name="list" prop="menu-config" />.<ApiLink name="list" prop="options" /> 配置项中的 visible 设置是否显示，示例中部分菜单项被隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
