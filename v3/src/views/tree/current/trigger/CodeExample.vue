<template>
  <div>
    <CodeLight path="tree/current/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="只允许选中父节点">
          <div>通过 <ApiLink name="tree" prop="node-config" />.<ApiLink name="tree" prop="isCurrent" /> 开启当前节点功能，通过 <ApiLink name="tree" prop="node-config" />.<ApiLink name="tree" prop="trigger" /> 设置选中触发方式，设置为 parent 时只允许选中拥有子节点的父节点</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/current/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="只允许选中子节点">
          <div>通过 <ApiLink name="tree" prop="node-config" />.<ApiLink name="tree" prop="isCurrent" /> 开启当前节点功能，通过 <ApiLink name="tree" prop="node-config" />.<ApiLink name="tree" prop="trigger" /> 设置选中触发方式，设置为 child 时只允许选中没有子节点的节点</div>
          <div>同时通过 <ApiLink name="tree" prop="trigger" /> 设置为 node，点击节点本身即可展开或收起节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
