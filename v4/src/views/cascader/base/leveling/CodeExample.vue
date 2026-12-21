<template>
  <div>
    <CodeLight path="cascader/base/leveling/Demo1">
      <template #tip>
        <!--平级结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderBaseLeveling')">
          <div>支持自动转换带有父子层级字段的平级列表数据，例如 <ApiLink name="cascader" prop="tree-config" />.<ApiLink name="cascader" prop="keyField" />、<ApiLink name="cascader" prop="tree-config" />.<ApiLink name="cascader" prop="parentField" />。只需要设置 <ApiLink name="cascader" prop="tree-config" />.<ApiLink name="cascader" prop="transform" /> 就可以开启自动转换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
