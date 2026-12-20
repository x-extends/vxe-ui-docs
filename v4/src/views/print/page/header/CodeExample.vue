<template>
  <div>
    <CodeLight path="print/page/header/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="页眉、标题">
          <div>显示标题</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/header/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义页眉">
          <div>通过自定义插槽实现页眉，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/header/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="将页码显示在页眉上方">
          <div>演示 <ApiLink name="print" /> 的将页码显示在页眉上方</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
