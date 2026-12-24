<template>
  <div>
    <CodeLight path="select/config/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigDisabled')">
          <div>通过 <ApiLink name="select" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/config/disabled/Demo2">
      <template #tip>
        <!--禁用指定选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectConfigDisabledD21')">
          <div>演示 <ApiLink name="select" /> 的禁用指定选项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
