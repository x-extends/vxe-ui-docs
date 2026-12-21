<template>
  <div>
    <CodeLight path="button/router/Demo1">
      <template #tip>
        <!--路由模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonRouter')">
          <div>通过 <ApiLink name="button" prop="router-link" /> 设置路由参数进行跳转</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/router/Demo2">
      <template #tip>
        <!--文本模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonRouterD21')">
          <div>演示 <ApiLink name="button" /> 的文本模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
