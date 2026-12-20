<template>
  <div>
    <CodeLight path="button/router/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="路由模式">
          <div>通过设置 routerLink={name,query,params} 参数跳转路由</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/router/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本模式">
          <div>演示 <ApiLink name="button" /> 的文本模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
