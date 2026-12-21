<template>
  <div>
    <CodeLight path="checkbox/buttonStatus/Demo1">
      <template #tip>
        <!--按钮状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxButtonStatus')">
          <div>通过 <ApiLink name="checkbox-group" prop="status" /> 设置按钮状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
