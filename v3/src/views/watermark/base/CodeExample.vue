<template>
  <div>
    <CodeLight path="watermark/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkBase')">
          <div>水印默认会铺满父容器，通过 <ApiLink name="watermark" prop="content" /> 设置水印文字，只需要调整父容器宽高就可以改变大小</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
