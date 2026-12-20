<template>
  <div>
    <CodeLight path="watermark/global/watermark/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="全局水印">
          <div>通过 VxeUI.watermark.load 与 VxeUI.watermark.clear 全局加载与清除水印，示例中点击按钮加载与清除水印</div>
        </vxe-tip>
        <vxe-tip status="success" title="调用方式">
          <div>加载水印：VxeUI.watermark.load({})</div>
          <div>清除水印：VxeUI.watermark.clear()</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
