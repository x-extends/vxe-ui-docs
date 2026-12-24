<template>
  <div>
    <CodeLight path="link/router/Demo1">
      <template #tip>
        <!--路由模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.linkRouter')">
          <div>通过 <ApiLink name="link" prop="router-link" /> 设置路由参数进行跳转</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
