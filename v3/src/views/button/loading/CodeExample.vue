<template>
  <div>
    <CodeLight path="button/loading/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="加载中">
          <div>通过 <ApiLink name="button" prop="loading" /> 开启加载状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/loading/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="普通按钮">
          <div>通过 <ApiLink name="button" prop="loading" /> 开启加载状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
