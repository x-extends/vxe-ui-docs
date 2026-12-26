<template>
  <div>
    <CodeLight path="progress/style/Demo1">
      <template #tip>
        <!--样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressStyle')">
          <div>通过 <ApiLink name="progress" prop="color" /> 设置进度条颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="progress/style/Demo2">
      <template #tip>
        <!--轨道颜色-->
        <vxe-tip status="primary" :title="$t('app.compTips.progressStyleD21')">
          <div>通过 <ApiLink name="progress" prop="rail-color" /> 设置进度条轨道颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="progress/style/Demo3">
      <template #tip>
        <!--线宽-->
        <vxe-tip status="primary" :title="$t('app.compTips.progressStyleD31')">
          <div>通过 <ApiLink name="progress" prop="stroke-width" /> 设置进度条线宽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="progress/style/Demo4">
      <template #tip>
        <!--宽度-->
        <vxe-tip status="primary" :title="$t('app.compTips.progressStyleD41')">
          <div>通过 <ApiLink name="progress" prop="width" /> 设置进度条宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
