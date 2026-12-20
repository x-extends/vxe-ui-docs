<template>
  <div>
    <CodeLight path="alert/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="基础">
          <div>用于在页面中显示警示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="alert/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="设置内容">
          <div>通过 <ApiLink name="alert" prop="content" /> 设置提示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
