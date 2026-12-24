<template>
  <div>
    <CodeLight path="password-input/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputSize')">
          <div>通过 <ApiLink name="password-input" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
