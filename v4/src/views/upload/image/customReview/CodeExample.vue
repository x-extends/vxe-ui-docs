<template>
  <div>
    <CodeLight path="upload/image/customReview/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义预览">
          <div>默认可以通过参数 <ApiLink name="upload" prop="show-preview" /> 启用或关闭预览，也可以通过 <ApiLink name="upload" prop="preview-method" /> 来自定义预览</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/image/customReview/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义预览弹窗">
          <div>通过自定义插槽实现预览弹窗，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
