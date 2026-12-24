<template>
  <div>
    <CodeLight path="password-input/readonly/Demo1">
      <template #tip>
        <!--只读模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputReadonly')">
          <div>通过 <ApiLink name="password-input" prop="readonly" /> 设置查看模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
