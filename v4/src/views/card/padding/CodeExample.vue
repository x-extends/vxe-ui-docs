<template>
  <div>
    <CodeLight path="card/padding/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="边距">
          <div>默认是显示边距的，可以通过 padding 属性设置间距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="card/padding/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="不显示边距">
          <div>通过 <ApiLink name="card" prop="padding" /> 设置内边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="card/padding/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="不显示边距和边框">
          <div>通过 <ApiLink name="card" prop="padding" /> 设置内边距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
