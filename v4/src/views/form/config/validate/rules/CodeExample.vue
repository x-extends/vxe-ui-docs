<template>
  <div>
    <CodeLight path="form/config/validate/rules/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="校验规则配置">
          <div>通过给表单加 <ApiLink name="form" prop="rules" /> 配置全局规则</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/validate/rules/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="局部规则">
          <div>也可以单独给表单项加 <ApiLink name="form-item" prop="rules" /> 局部规则，覆盖全局会覆盖全局规则</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
