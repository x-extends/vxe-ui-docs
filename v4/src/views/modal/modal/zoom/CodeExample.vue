<template>
  <div>
    <CodeLight path="modal/modal/zoom/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="窗口最大化与最小化">
          <div>通过 <ApiLink name="modal" prop="show-maximize" /> 和 <ApiLink name="modal" prop="show-minimize" /> 开启窗口最大化与最小化功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/zoom/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="叠加多窗口">
          <div>演示 <ApiLink name="modal" /> 的叠加多窗口</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
