<template>
  <div>
    <CodeLight path="radio/buttonDisabled/Demo1">
      <template #tip>
        <!--按钮禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.radioButtonDisabled')">
          <div>通过 <ApiLink name="radio-group" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
