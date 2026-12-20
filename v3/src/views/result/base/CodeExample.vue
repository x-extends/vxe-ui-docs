<template>
  <div>
    <CodeLight path="result/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="基础">
          <div>通过 <ApiLink name="result" prop="title" /> 设置标题、<ApiLink name="result" prop="content" /> 设置内容，未设置图标时显示默认图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
