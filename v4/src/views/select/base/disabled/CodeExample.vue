<template>
  <div>
    <CodeLight path="select/base/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectBaseDisabled')">
          <div>通过 <ApiLink name="select" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/base/disabled/Demo2">
      <template #tip>
        <!--禁用指定选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectBaseDisabledD21')">
          <div>通过 <ApiLink name="select" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
