<template>
  <div>
    <CodeLight path="context-menu/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.contextMenuLoading')">
          <div>通过 <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="loading" /> 配置菜单是否加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
