<template>
  <div>
    <CodeLight path="form/basics/visible/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示与隐藏项">
          <div>通过修改 <ApiLink name="form-item" prop="visible" /> 属性来设置是否显示，更新后会自动响应变化</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/visible/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示与隐藏项">
          <div>通过调用 <ApiLink name="form" prop="showItem" />, <ApiLink name="form" prop="hideItem" /> 方法来设置是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
