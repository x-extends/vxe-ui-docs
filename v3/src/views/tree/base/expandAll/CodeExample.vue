<template>
  <div>
    <CodeLight path="tree/base/expandAll/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="默认展开全部节点">
          <div>默认展开全部节点，通过配置 <ApiLink name="tree" prop="expand-all" /> 属性来设置默认展开所有节点</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>需要注意默认行为只会在首次触发一次，如果需要多次执行，通过调用 <ApiLink name="tree" prop="setAllExpandNode" /> 方法来手动控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
