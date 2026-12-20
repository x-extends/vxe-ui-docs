<template>
  <div>
    <CodeLight path="form/config/itemTemplate/readonly/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="只读模式">
          <div>通过 <ApiLink name="form" prop="readonly" /> 参数设置表单只读，所有被支持的控件会默认继承该属性，如果是自定义的组件，通过插槽接收参数来设置</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>在只读模式中，校验功能是无效的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
