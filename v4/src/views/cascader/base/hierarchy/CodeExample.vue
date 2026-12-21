<template>
  <div>
    <CodeLight path="cascader/base/hierarchy/Demo1">
      <template #tip>
        <!--层级结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderBaseHierarchy')">
          <div>支持渲染带有树层级结构的数据，例如 <ApiLink name="cascader" prop="tree-config" />.<ApiLink name="cascader" prop="keyField" />、<ApiLink name="cascader" prop="tree-config" />.<ApiLink name="cascader" prop="childrenField" /></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
