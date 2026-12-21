<template>
  <div>
    <CodeLight path="checkbox/buttonDisabled/Demo1">
      <template #tip>
        <!--按钮禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxButtonDisabled')">
          <div>通过 <ApiLink name="checkbox-group" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
