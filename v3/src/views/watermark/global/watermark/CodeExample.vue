<template>
  <div>
    <CodeLight path="watermark/global/watermark/Demo1">
      <template #tip>
        <!--全局调用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkGlobal')">
          <div>通过 VxeUI.watermark.load 与 VxeUI.watermark.clear 全局加载与清除水印，示例中点击按钮加载与清除水印</div>
        </vxe-tip>
        <!--调用方式-->
        <vxe-tip status="success" :title="$t('app.compTips.watermarkGlobalWatermarkD12')">
          <div>加载水印：VxeUI.watermark.load({})</div>
          <div>清除水印：VxeUI.watermark.clear()</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
