<template>
  <div>
    <CodeLight path="space/separator/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="间隔符">
          <div>通过 <ApiLink name="space" prop="separator" /> 设置间隔符</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="space/separator/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="使用插槽模板">
          <div>通过自定义插槽实现使用内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
