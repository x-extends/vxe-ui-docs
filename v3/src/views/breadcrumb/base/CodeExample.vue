<template>
  <div>
    <CodeLight path="breadcrumb/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="基础">
          通过 <ApiLink name="breadcrumb-item" prop="title" /> 设置每个面包屑条目的标题
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="breadcrumb/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分隔符">
          通过 <ApiLink name="breadcrumb" prop="separator" /> 自定义分隔符
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="breadcrumb/base/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="点击事件">
          点击条目会触发 <ApiLink name="breadcrumb" prop="click" /> 事件，示例中点击后弹出提示信息
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="breadcrumb/base/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="路由链接">
          通过 <ApiLink name="breadcrumb-item" prop="router-link" /> 配置路由链接，点击条目跳转到对应页面
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="breadcrumb/base/Demo5">
      <template #tip>
        <vxe-tip status="primary" title="自定义内容">
          通过默认插槽自定义条目内容
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
