<template>
  <div>
    <CodeLight path="image-group/showPrintButton/Demo1">
      <template #tip>
        <!--打印按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageGroupShowPrintButton')">
          <div>默认显示打印按钮，通过设置 <ApiLink name="image-group" prop="show-print-button" /> 关闭打印按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
