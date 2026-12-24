<template>
  <div>
    <CodeLight path="menu/menu/loading/Demo1">
      <template #tip>
        <!--异步加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuMenuLoading')">
          <div>通过 <ApiLink name="menu" prop="menu-config" />.<ApiLink name="menu" prop="options" />.<ApiLink name="menu" prop="loading" /> 来配置是否加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
