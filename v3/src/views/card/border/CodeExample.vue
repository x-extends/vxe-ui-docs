<template>
  <div>
    <CodeLight path="card/border/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="边框">
          <div>通过 border 属性设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="card/border/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="不显示边框">
          <div>通过 <ApiLink name="card" prop="border" /> 开启边框显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
