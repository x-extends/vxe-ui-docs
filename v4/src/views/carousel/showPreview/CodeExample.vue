<template>
  <div>
    <CodeLight path="carousel/showPreview/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="预览图片">
          <div>可以通过 <ApiLink name="carousel" prop="show-preview" /> 启用点击图片预览功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="carousel/showPreview/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="纵向排版">
          <div>通过 <ApiLink name="carousel" prop="show-preview" /> 开启纵向排版</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
