<template>
  <div>
    <CodeLight path="form/config/template/prefix/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义标题前缀模板">
          <div>通过插槽 <ApiLink name="form-item" prop="prefix" /> 来自定义标题前缀模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/template/prefix/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义 JSX 模板">
          <div>通过自定义插槽实现JSX 模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
