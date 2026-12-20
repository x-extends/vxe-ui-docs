<template>
  <div>
    <CodeLight path="layout/other/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="内边距">
          <div>通过 <ApiLink name="layout-aside" prop="padding" /> 和 <ApiLink name="layout-body" prop="padding" /> 显示内边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="layout/other/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义回到顶部">
          <div>通过 <ApiLink name="layout-body" prop="show-backtop" /> 显示回到顶部按钮，通过 layout-body 的 backtop-top 与 backtop-bottom 插槽自定义按钮上方和下方的内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
