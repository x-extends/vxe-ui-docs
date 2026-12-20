<template>
  <div>
    <CodeLight path="tree/base/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>默认点击展开按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>通过 <ApiLink name="tree" prop="trigger" /> 设置为点击行展开模式，点击节点行即可展开或收起节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
