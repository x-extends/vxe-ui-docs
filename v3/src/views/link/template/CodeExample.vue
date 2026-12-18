<template>
  <div>
    <CodeLight path="link/template/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="默认插槽">
          通过默认插槽自定义链接内容
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="link/template/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="图标插槽">
          通过 icon 插槽自定义链接图标
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
