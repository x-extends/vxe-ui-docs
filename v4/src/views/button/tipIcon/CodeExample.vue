<template>
  <div>
    <CodeLight path="button/tipIcon/Demo1">
      <template #tip>
        <!--提示图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonTipIcon')">
          <div>演示 <ApiLink name="button" /> 的前缀、后缀提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/tipIcon/Demo2">
      <template #tip>
        <!--文本按钮的前后缀提示-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonTipIconD21')">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式，通过 <ApiLink name="button" prop="prefix-tooltip" /> 设置前缀提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
