<template>
  <div>
    <CodeLight path="password-input/floatAlign/Demo1">
      <template #tip>
        <!--对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputFloatAlign')">
          <div>通过 <ApiLink name="password-input" prop="float-align" /> 设置浮动标签的对齐方式，可选 left、center、right</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
