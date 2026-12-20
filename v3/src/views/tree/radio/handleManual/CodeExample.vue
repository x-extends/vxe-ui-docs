<template>
  <div>
    <CodeLight path="tree/radio/handleManual/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="手动操作">
          <div>直接修改 <ApiLink name="tree" prop="check-node-key" /> 绑定的变量就可以双向同步</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/radio/handleManual/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="调用方法">
          <div>通过调用 <ApiLink name="tree" prop="setRadioNodeId" />、<ApiLink name="tree" prop="clearRadioNode" />、<ApiLink name="tree" prop="getRadioNodeId" /> 方法来选中、取消与获取选中的节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
