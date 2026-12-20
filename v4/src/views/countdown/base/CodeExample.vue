<template>
  <div>
    <CodeLight path="countdown/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="倒计时">
          <div>通过 <ApiLink name="countdown" prop="model-value" /> 指定毫秒数来启动倒计时</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分秒">
          <div>剩余毫秒数不足 1 分钟时，只显示分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="时分秒">
          <div>剩余毫秒数不足 1 小时时，只显示时分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="天时分秒">
          <div>剩余毫秒数不足 1 天时，只显示天时分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo5">
      <template #tip>
        <vxe-tip status="primary" title="月天时分秒">
          <div>剩余毫秒数不足 1 月时，只显示月天时分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo6">
      <template #tip>
        <vxe-tip status="primary" title="年月天时分秒">
          <div>剩余毫秒数超过 1 月时，显示年月天时分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
