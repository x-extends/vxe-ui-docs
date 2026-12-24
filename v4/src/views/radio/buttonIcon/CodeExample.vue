<template>
  <div>
    <CodeLight path="radio/buttonIcon/Demo1">
      <template #tip>
        <!--按钮图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.radioButtonIcon')">
          <div>演示 <ApiLink name="radio" /> 的按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="radio/buttonIcon/Demo2">
      <template #tip>
        <!--图标和文字-->
        <vxe-tip status="primary" :title="$t('app.compTips.radioButtonIconD21')">
          <div>演示 <ApiLink name="radio" /> 的图标和文字</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
