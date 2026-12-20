<template>
  <div>
    <CodeLight path="cascader/other/region/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="省市区">
          <div>演示 <ApiLink name="cascader" /> 的省市区</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="cascader/other/region/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="多选">
          <div>通过 <ApiLink name="cascader" prop="multiple" /> 开启多选模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
