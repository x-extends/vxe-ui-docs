<template>
  <div>
    <CodeLight path="tree-select/base/loading/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="加载中">
          <div>按钮加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/base/loading/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="树加载中">
          <div>通过 <ApiLink name="tree-select" prop="tree-config" /> 设置树形配置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
