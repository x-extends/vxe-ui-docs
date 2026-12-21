<template>
  <div>
    <CodeLight path="context-menu/visible/Demo1">
      <template #tip>
        <!--是否显示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.contextMenuVisible')">
          <div>通过 <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="visible" /> 配置菜单是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
