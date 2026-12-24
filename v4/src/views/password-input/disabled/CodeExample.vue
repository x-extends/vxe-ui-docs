<template>
  <div>
    <CodeLight path="password-input/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputDisabled')">
          <div>通过 <ApiLink name="password-input" prop="disabled" /> 设置为禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
