<template>
  <div>
    <CodeLight path="button/align/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="纵向按钮组">
          纵向按钮组中按钮会拉伸至同宽，通过 <ApiLink name="button" prop="align" /> 参数控制按钮内容的对齐方式
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/align/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="对齐方式">按钮自身的对齐方式，配合固定宽度展示效果</vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
