<template>
  <div>
    <CodeLight path="backtop/template/bottom/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义底部模板">
          <div>通过 bottom 插槽在按钮下方添加自定义内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="backtop/template/bottom/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="不渲染底部插槽">
          <div>通过 <ApiLink name="backtop" prop="show-bottom" /> 控制底部插槽是否渲染，默认为 true，示例中第二个按钮设置为 false 不渲染底部插槽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
