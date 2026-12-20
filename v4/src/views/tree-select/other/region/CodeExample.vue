<template>
  <div>
    <CodeLight path="tree-select/other/region/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="省市区">
          <div>演示 <ApiLink name="tree-select" /> 的省市区</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/other/region/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="只能选择到最后一级">
          <div>演示 <ApiLink name="tree-select" /> 的只能选择到最后一级</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/other/region/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="多选">
          <div>通过 <ApiLink name="tree-select" prop="multiple" /> 开启多选模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
