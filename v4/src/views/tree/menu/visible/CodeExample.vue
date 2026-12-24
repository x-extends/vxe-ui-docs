<template>
  <div>
    <CodeLight path="tree/menu/visible/Demo1">
      <template #tip>
        <!--是否显示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeMenuVisible')">
          <div>通过 <ApiLink name="tree" prop="menu-config" />.<ApiLink name="tree" prop="options" />.<ApiLink name="tree" prop="visible" /> 来配置是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
