<template>
  <div>
    <CodeLight path="tree/checkbox/handleManual/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="手动操作">
          <div>直接修改绑定的变量就可以双向同步</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/checkbox/handleManual/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="调用方法">
          <div>通过调用树实例的方法操作复选状态，示例中调用 <ApiLink name="tree" prop="setCheckboxByNodeId" /> 按主键选中与取消、<ApiLink name="tree" prop="setAllCheckboxNode" /> 全选与取消所有、<ApiLink name="tree" prop="getCheckboxNodeIds" /> 获取已选主键</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
