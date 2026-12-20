<template>
  <div>
    <CodeLight path="tree-select/base/multiple/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="多选">
          <div>通过 <ApiLink name="tree-select" prop="multiple" /> 启用多选</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>需要注意，value 值不能包含逗号，逗号属于分割值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
