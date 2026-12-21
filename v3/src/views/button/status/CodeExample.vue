<template>
  <div>
    <CodeLight path="button/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonStatus')">
          <div>演示 <ApiLink name="button" /> 的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/status/Demo2">
      <template #tip>
        <!--普通按钮的状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonStatusD21')">
          <div>演示 <ApiLink name="button" /> 的普通按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
