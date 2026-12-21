<template>
  <div>
    <CodeLight path="context-menu/disabled/Demo1">
      <template #tip>
        <!--是否禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.contextMenuDisabled')">
          <div>通过 <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="disabled" /> 配置菜单是否禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
