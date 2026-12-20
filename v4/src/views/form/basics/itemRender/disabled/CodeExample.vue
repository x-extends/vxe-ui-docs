<template>
  <div>
    <CodeLight path="form/basics/itemRender/disabled/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="禁用模式">
          <div>通过 <ApiLink name="form" prop="disabled" /> 参数设置表单只读，所有被支持的控件会默认继承该属性</div>
        </vxe-tip>
        <vxe-tip status="success" title="禁用模式">
          <div>在禁用模式中，校验功能是有效的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
