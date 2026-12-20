<template>
  <div>
    <CodeLight path="image/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="设置宽度">
          <div>通过 <ApiLink name="image" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="image/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="设置高度">
          <div>通过 <ApiLink name="image" prop="height" /> 设置高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
