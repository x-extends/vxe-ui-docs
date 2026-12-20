<template>
  <div>
    <CodeLight path="loading/template/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义图标和提示">
          <div>通过 icon 插槽自定义加载图标，通过 text 插槽自定义提示文字</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="loading/template/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义插槽模板">
          <div>通过 default 插槽完全自定义加载内容，示例中显示为图片和提示文字</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
