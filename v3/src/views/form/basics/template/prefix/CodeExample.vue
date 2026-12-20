<template>
  <div>
    <CodeLight path="form/basics/template/prefix/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义标题前缀模板">
          <div>通过插槽 <ApiLink name="form-item" prop="prefix" /> 来自定义标题前缀模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/template/prefix/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="上下布局">
          <div>演示 <ApiLink name="form" /> 的上下布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
