<template>
  <div>
    <CodeLight path="list/menu/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listMenuLoading')">
          <div>通过菜单项的 <ApiLink name="list" prop="menu-config" />.<ApiLink name="list" prop="options" /> 配置项中的 loading 设置是否加载中，示例中通过 <ApiLink name="list" prop="menu-config" />.<ApiLink name="list" prop="visibleMethod" /> 模拟异步加载，先显示加载状态，300 毫秒后隐藏对应的菜单项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
