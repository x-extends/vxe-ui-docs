<template>
  <div>
    <CodeLight path="checkbox/buttonIcon/Demo1">
      <template #tip>
        <!--按钮图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxButtonIcon')">
          <div>通过 <ApiLink name="checkbox-button" prop="icon" /> 设置按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="checkbox/buttonIcon/Demo2">
      <template #tip>
        <!--图标和文字-->
        <vxe-tip status="primary" :title="$t('app.compTips.checkboxButtonIconD21')">
          <div>演示 <ApiLink name="checkbox-button" /> 的图标和文字</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
