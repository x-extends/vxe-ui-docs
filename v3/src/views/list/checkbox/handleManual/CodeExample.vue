<template>
  <div>
    <CodeLight path="list/checkbox/handleManual/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="手动操作">
          <div>直接修改绑定的 <ApiLink name="list" prop="check-row-keys" /> 变量就可以双向同步复选的选中状态，示例中通过按钮演示选中、取消、全选、取消所有与获取已选主键</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="list/checkbox/handleManual/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="调用方法">
          <div>通过调用列表实例的方法操作复选状态，示例中调用 setCheckboxRowByKey 按主键选中与取消、setAllCheckboxRow 全选与取消所有、getCheckboxRowKeys 获取已选主键</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
