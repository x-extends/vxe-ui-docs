<template>
  <div>
    <CodeLight path="tabs/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsDisabled')">
          <div>通过 <ApiLink name="tab-pane" prop="disabled" /> 设置页签禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/disabled/Demo2">
      <template #tip>
        <!--配置式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsDisabledD21')">
          <div>演示 <ApiLink name="tabs" /> 的配置式禁用页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
