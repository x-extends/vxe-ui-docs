<template>
  <div>
    <CodeLight path="form/basics/children/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="分行/分列">
          <div>分行/分列</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/children/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="带边框背景">
          <div>通过 <ApiLink name="form" prop="border" /> 开启边框显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
