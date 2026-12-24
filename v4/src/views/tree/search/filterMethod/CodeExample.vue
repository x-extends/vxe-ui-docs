<template>
  <div>
    <CodeLight path="tree/search/filterMethod/Demo1">
      <template #tip>
        <!--自定义过滤方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSearchFilterMethod')">
          <div>通过 <ApiLink name="tree" prop="filter-config" />.<ApiLink name="tree" prop="filterMethod" /> 自定义过滤方法来重写匹配逻辑，示例中重写为精确匹配</div>
          <div>开启 <ApiLink name="tree" prop="filter-config" />.<ApiLink name="tree" prop="autoExpandAll" /> 后，过滤后自动展开所有节点，清除过滤时自动收起</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
