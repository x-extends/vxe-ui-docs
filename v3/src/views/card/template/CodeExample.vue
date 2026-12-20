<template>
  <div>
    <CodeLight path="card/template/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义插槽模板">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="card/template/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="不显示边距">
          <div>演示 <ApiLink name="card" /> 的不显示边距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
