<template>
  <div>
    <CodeLight path="empty/imageUrl/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义图片">
          <div>通过 <ApiLink name="empty" prop="image-url" /> 设置空数据图片，设置后替代默认图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="empty/imageUrl/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="设置图片大小">
          <div>通过 <ApiLink name="empty" prop="image-style" /> 设置图片样式，示例中设置高度为 200px</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
