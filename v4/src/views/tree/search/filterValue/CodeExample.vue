<template>
  <div>
    <CodeLight path="tree/search/filterValue/Demo1">
      <template #tip>
        <!--过滤节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSearchFilterValue')">
          <div>通过 <ApiLink name="tree" prop="filter-value" /> 就可以设置过滤功能</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeSearchFilterValueD12')">
          <div>过滤功能只支持 <ApiLink name="tree" prop="transform" /> 模式，其他模式仅支持一级节点的过滤</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/search/filterValue/Demo2">
      <template #tip>
        <!--过滤后自动展开-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeSearchFilterValueD21')">
          <div>通过 <ApiLink name="tree" prop="filter-config" />.<ApiLink name="tree" prop="autoExpandAll" /> 来设置过滤后自动展开与收起，示例中输入关键字过滤后匹配的节点会自动展开，清除后自动收起</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
