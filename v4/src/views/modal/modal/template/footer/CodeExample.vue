<template>
  <div>
    <CodeLight path="modal/modal/template/footer/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义模板">
          <div>通过自定义插槽实现模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/template/footer/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义 JSX 模板">
          <div>通过自定义插槽实现JSX 模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
