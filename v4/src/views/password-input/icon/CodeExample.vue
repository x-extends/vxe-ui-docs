<template>
  <div>
    <CodeLight path="password-input/icon/Demo1">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputIcon')">
          <div>可以通过 <ApiLink name="password-input" prop="prefix-icon" />, <ApiLink name="password-input" prop="suffix-icon" /> 来显示前缀和后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
