<template>
  <div>
    <CodeLight path="form/basics/titleBackground/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="标题背景">
          <div>通过 <ApiLink name="form" prop="border" /> 和 <ApiLink name="form" prop="title-background" /> 实现带背景的表格样式</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>标题背景只对 <ApiLink name="form" prop="border" /> 开启后有效</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/titleBackground/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="垂直布局">
          <div>通过 <ApiLink name="form" prop="title-background" /> 设置标题背景色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
