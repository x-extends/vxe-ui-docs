<template>
  <div>
    <CodeLight path="cascader/search/filterValue/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="过滤节点">
          <div>通过 <ApiLink name="cascader" prop="filterable" /> 就可以设置过滤功能</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>过滤功能只支持 <ApiLink name="cascader" prop="tree-config" />.<ApiLink name="cascader" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="cascader/search/filterValue/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="多选">
          <div>演示 <ApiLink name="cascader" /> 的多选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
