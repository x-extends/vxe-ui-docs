<template>
  <div>
    <CodeLight path="tree/menu/icon/Demo1">
      <template #tip>
        <!--前缀与后缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeMenuIcon')">
          <div>通过 <ApiLink name="tree" prop="menu-config" />.<ApiLink name="tree" prop="options" />.<ApiLink name="tree" prop="prefixIcon" /> 来配置前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
