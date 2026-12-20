<template>
  <div>
    <CodeLight path="tree/search/filterValue/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="过滤节点">
          <div>通过 <ApiLink name="tree" prop="filter-value" /> 就可以设置过滤功能</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>过滤功能只支持 <ApiLink name="tree" prop="transform" /> 模式，其他模式仅支持一级节点的过滤</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/search/filterValue/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="过滤后自动展开">
          <div>通过 <ApiLink name="tree" prop="filter-config" />.<ApiLink name="tree" prop="autoExpandAll" /> 来设置过滤后自动展开与收起，示例中输入关键字过滤后匹配的节点会自动展开，清除后自动收起</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
