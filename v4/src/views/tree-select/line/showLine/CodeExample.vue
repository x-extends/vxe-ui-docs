<template>
  <div>
    <CodeLight path="tree-select/line/showLine/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示连接线">
          <div>通过 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="show-line" /> 启用连接线</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/line/showLine/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="单选框与连接线">
          <div>通过 <ApiLink name="tree-select" prop="show-radio" /> 开启单选框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/line/showLine/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="复选框与连接线">
          <div>通过 <ApiLink name="tree-select" prop="show-checkbox" /> 开启复选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
