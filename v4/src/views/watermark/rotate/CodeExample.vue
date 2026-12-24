<template>
  <div>
    <CodeLight path="watermark/rotate/Demo1">
      <template #tip>
        <!--旋转角度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkRotate')">
          <div>通过 <ApiLink name="watermark" prop="rotate" /> 设置水印旋转角度，单位为度，默认 -30，示例中为 -30 度倾斜效果</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="watermark/rotate/Demo2">
      <template #tip>
        <!--旋转角度-->
        <vxe-tip status="primary" :title="$t('app.compTips.watermarkRotateD21')">
          <div>设置 <ApiLink name="watermark" prop="rotate" /> 为 0 时水印水平显示，不旋转</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
