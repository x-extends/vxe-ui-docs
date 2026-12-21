<template>
  <div>
    <CodeLight path="button/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonDisabled')">
          <div>通过 <ApiLink name="button" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/disabled/Demo2">
      <template #tip>
        <!--下拉按钮的禁用状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDisabledD21')">
          <div>通过 <ApiLink name="button" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
