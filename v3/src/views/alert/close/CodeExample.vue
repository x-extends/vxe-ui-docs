<template>
  <div>
    <CodeLight path="alert/close/Demo1">
      <template #tip>
        <!--可关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.alertClose')">
          <div>通过 <ApiLink name="alert" prop="show-close" /> 显示关闭按钮，通过开关控制显示隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="alert/close/Demo2">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compTips.alertCloseD21')">
          <div>同时显示状态，通过 <ApiLink name="alert" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="alert/close/Demo3">
      <template #tip>
        <!--关闭事件-->
        <vxe-tip status="primary" :title="$t('app.compTips.alertCloseD31')">
          <div>监听 <ApiLink name="alert" prop="close" /> 事件，通过开关控制显示隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
