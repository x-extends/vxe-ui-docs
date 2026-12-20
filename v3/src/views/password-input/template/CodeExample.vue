<template>
  <div>
    <CodeLight path="password-input/template/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义前缀插槽">
          <div>通过 prefix 插槽自定义前缀内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="password-input/template/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义后缀插槽">
          <div>通过 suffix 插槽自定义后缀内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
