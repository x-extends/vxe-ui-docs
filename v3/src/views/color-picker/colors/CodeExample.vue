<template>
  <div>
    <CodeLight path="color-picker/colors/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义快捷颜色">
          <div>通过自定义插槽实现快捷颜色，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="color-picker/colors/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="颜色列表">
          <div>也可以使用 rgb 类型颜色列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
