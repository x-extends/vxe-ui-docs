<template>
  <div>
    <CodeLight path="color-picker/global/effect/Demo1">
      <template #tip>
        <!--效果处理-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadGlobalColorEffect')">
          <div>调用 VxeUI.color.lighten(color, ratio) 方法给颜色高亮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="color-picker/global/effect/Demo2">
      <template #tip>
        <!--颜色加深-->
        <vxe-tip status="primary" :title="$t('app.compTips.colorPickerGlobalEffectD21')">
          <div>调用 VxeUI.color.darken(color, ratio) 方法给颜色加深</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
