<template>
  <div>
    <CodeLight path="password-input/editable/Demo1">
      <template #tip>
        <!--不可编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputEditable')">
          <div>通过 <ApiLink name="password-input" prop="editable" /> 设置禁止输入</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
