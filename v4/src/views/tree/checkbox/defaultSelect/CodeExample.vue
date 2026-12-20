<template>
  <div>
    <CodeLight path="tree/checkbox/defaultSelect/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="默认选中">
          <div>通过 <ApiLink name="tree" prop="check-node-keys" /> 设置默认选中的节点主键</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>需要注意默认行为只会触发一次，如果需要每次选中，可以配合 <ApiLink name="tree" prop="getCheckboxNodes" />、<ApiLink name="tree" prop="setCheckboxByNodeId" /> 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
