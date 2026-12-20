<template>
  <div>
    <CodeLight path="upload/image/tip/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义提示语">
          <div>通过自定义插槽实现提示语，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/image/tip/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义插槽模板">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
