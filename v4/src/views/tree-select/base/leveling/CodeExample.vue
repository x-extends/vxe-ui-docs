<template>
  <div>
    <CodeLight path="tree-select/base/leveling/Demo1">
      <template #tip>
        <!--平级结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectBaseLeveling')">
          <div>支持自动转换带有父子层级字段的平级列表数据，例如 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="title-field" />、<ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="key-field" />、<ApiLink name="tree-select" prop="parent-field" />。只需要设置 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="transform" /> 就可以开启自动转换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
