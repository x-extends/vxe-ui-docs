<template>
  <div>
    <CodeLight path="password-input/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputClearable')">
          <div>通过 <ApiLink name="password-input" prop="clearable" /> 开启可清除状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
