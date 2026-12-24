<template>
  <div>
    <CodeLight path="password-input/width/Demo1">
      <template #tip>
        <!--宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputWidth')">
          <div>通过 <ApiLink name="password-input" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
