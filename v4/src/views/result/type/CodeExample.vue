<template>
  <div>
    <CodeLight path="result/type/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="内置类型">
          <div>通过 <ApiLink name="result" prop="type" /> 设置内置类型，可选 success、error、info、warning、question、loading，自动渲染对应图标与主题色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="result/type/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="类型优先级">
          <div><ApiLink name="result" prop="type" /> 与 <ApiLink name="result" prop="status" /> 同时设置时以 <ApiLink name="result" prop="status" /> 为准，示例中 type 为 success、status 为 error 时显示 error 主题</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
