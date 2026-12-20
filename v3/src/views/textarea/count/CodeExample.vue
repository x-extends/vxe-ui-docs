<template>
  <div>
    <CodeLight path="textarea/count/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示字数统计"></vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/count/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义字数计算">
          通过 <ApiLink name="textarea" prop="count-method" /> 自定义字数计算逻辑
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/count/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="显示位置">
          通过 <ApiLink name="textarea" prop="count-position" /> 自定义显示位置
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
