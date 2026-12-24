<template>
  <div>
    <CodeLight path="text/suffixIcon/Demo1">
      <template #tip>
        <!--后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textSuffixIcon')">
          <div>通过 <ApiLink name="text" prop="suffix-icon" /> 设置后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
