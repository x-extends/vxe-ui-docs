<template>
  <div>
    <CodeLight path="select/base/template/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义选项模板">
          <div>自定义选项样式/自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/base/template/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义顶部和底部">
          <div>通过自定义插槽实现顶部和底部，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
