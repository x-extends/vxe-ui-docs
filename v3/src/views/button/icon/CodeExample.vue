<template>
  <div>
    <CodeLight path="button/icon/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="图标">
          图标参数 <ApiLink name="button" prop="icon" /> 是 <ApiLink name="button" prop="prefix-icon" /> 的简写
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/icon/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本按钮"></vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/icon/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="普通按钮"></vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/icon/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="前后缀插槽">
          通过 <ApiLink name="button" prop="prefix" />、<ApiLink name="button" prop="suffix" /> 插槽自定义前后缀内容
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
