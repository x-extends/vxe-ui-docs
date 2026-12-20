<template>
  <div>
    <CodeLight path="print/page/footer/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="页尾、页码">
          <div>显示页码</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/footer/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义页尾">
          <div>通过自定义插槽实现页尾，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
