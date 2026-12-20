<template>
  <div>
    <CodeLight path="tabs/beforeChangeMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="切换逻辑控制">
          <div>切换页签逻辑控制， <ApiLink name="tabs" prop="before-change-method" /> 方法拦截页签是否允许切换</div>
        </vxe-tip>
        <vxe-tip status="success" title="支持同步或异步">
          <div>通过 <ApiLink name="tabs" prop="before-change-method" /> 设置支持同步或异步</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
