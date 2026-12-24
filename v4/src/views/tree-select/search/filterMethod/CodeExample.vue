<template>
  <div>
    <CodeLight path="tree-select/search/filterMethod/Demo1">
      <template #tip>
        <!--自定义过滤方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectSearchFilterMethod')">
          <div>通过 <ApiLink name="tree-select" prop="filter-config" />.<ApiLink name="tree-select" prop="filterMethod" /> 自定义过滤方法来重写匹配逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
