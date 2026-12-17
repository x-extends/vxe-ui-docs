<template>
  <div>
    <CodeLight path="anchor/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="基础">
          通过 <ApiLink name="anchor" prop="container" /> 指定滚动容器，点击 <ApiLink name="anchor-link" prop="href" /> 链接定位到对应内容
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="anchor/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="点击事件">
          点击链接会触发 <ApiLink name="anchor" prop="click" /> 事件，示例中点击链接后弹出提示信息
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
