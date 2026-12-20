<template>
  <div>
    <CodeLight path="tree/base/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">默认点击展开按钮</vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          通过 <ApiLink name="tree" prop="trigger" /> 设置为点击行展开模式，点击节点行即可展开或收起节点
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
