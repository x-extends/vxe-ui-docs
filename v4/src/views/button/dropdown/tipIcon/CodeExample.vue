<template>
  <div>
    <CodeLight path="button/dropdown/tipIcon/Demo1">
      <template #tip>
        <!--提示图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonDropdownTipIcon')">
          <div>演示 <ApiLink name="button" /> 的前缀、后缀提示图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/tipIcon/Demo2">
      <template #tip>
        <!--文本按钮的提示图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDropdownTipIconD21')">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式，通过 <ApiLink name="button" prop="prefix-tooltip" />、<ApiLink name="button" prop="suffix-tooltip" /> 设置前缀、后缀提示图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
