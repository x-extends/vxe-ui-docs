<template>
  <div>
    <CodeLight path="menu/routerLink/Demo1">
      <template #tip>
        <!--路由模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuRouterLink')">
          <div>通过 <ApiLink name="menu" prop="routerLink" /> 设置路由信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
