<template>
  <div>
    <CodeLight path="number-input/integer/range/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="最小值与最大值">
          <div>限制最小值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/integer/range/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="限制最大值">
          <div>通过 <ApiLink name="number-input" prop="max" /> 设置最大值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/integer/range/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="限制最小值与最大值">
          <div>通过 <ApiLink name="number-input" prop="min" /> 设置最小值，通过 <ApiLink name="number-input" prop="max" /> 设置最大值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
