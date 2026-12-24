<template>
  <div>
    <CodeLight path="image/showPrintButton/Demo1">
      <template #tip>
        <!--显示打印按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageShowPrintButton')">
          <div>默认显示打印按钮，通过设置 <ApiLink name="image" prop="show-preview" /> 和 <ApiLink name="image" prop="show-print-button" /> 关闭打印按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
