<template>
  <div>
    <CodeLight path="breadcrumb/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="基础">
          <div>通过 <ApiLink name="breadcrumb" prop="title" /> 设置每个面包屑条目的标题</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="breadcrumb/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分隔符">
          <div>通过 <ApiLink name="breadcrumb" prop="separator" /> 自定义分隔符</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="breadcrumb/base/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="点击事件">
          <div>点击条目会触发 <ApiLink name="breadcrumb" prop="click" /> 事件，示例中点击后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="breadcrumb/base/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="路由链接">
          <div>通过 <ApiLink name="breadcrumb" prop="router-link" /> 配置路由链接，点击条目跳转到对应页面</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="breadcrumb/base/Demo5">
      <template #tip>
        <vxe-tip status="primary" title="自定义内容">
          <div>通过默认插槽自定义条目内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
