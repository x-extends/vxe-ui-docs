<template>
  <div>
    <CodeLight path="tree/menu/disabled/Demo1">
      <template #tip>
        <!--是否禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeMenuDisabled')">
          <div>通过 <ApiLink name="tree" prop="menu-config" />.<ApiLink name="tree" prop="options" />.<ApiLink name="tree" prop="disabled" /> 来配置是否禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
