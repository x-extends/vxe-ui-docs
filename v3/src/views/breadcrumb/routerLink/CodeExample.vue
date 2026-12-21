<template>
  <div>
    <CodeLight path="breadcrumb/routerLink/Demo1">
      <template #tip>
        <!--路由链接-->
        <vxe-tip status="primary" :title="$t('app.compMenu.breadcrumbRouterLink')">
          <div>通过 <ApiLink name="breadcrumb-item" prop="router-link" /> 配置路由链接，点击条目跳转到对应页面</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
