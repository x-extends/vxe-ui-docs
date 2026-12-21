<template>
  <div>
    <CodeLight path="gantt/tree/filter/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="树结构筛选">
          <div>树结构会默认情况下是父级被匹配到则所有子级也被匹配</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/filter/Demo2" preview-path="/resource/docsImg/table_filter_tree.gif">
      <template #tip>
        <vxe-tip status="primary" title="筛选">
          <div>如果需要对每个层级的子节点进行筛选，通过设置 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="filterConfig" /> 则会对每一行进行筛选，该模式下如果不存在子级，则父级就转为普通节点，不可展开。</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>需要注意仅支持 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
