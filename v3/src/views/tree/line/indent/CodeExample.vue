<template>
  <div>
    <CodeLight path="tree/line/indent/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="节点缩进">
          <div>通过 <ApiLink name="tree" prop="show-line" /> 开启连接线后，通过 css 变量来全局设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/line/indent/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="节点缩进配置">
          <div>配合 <ApiLink name="tree" prop="indent" /> 来设置节点缩进</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
