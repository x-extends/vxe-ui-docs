<template>
  <div>
    <CodeLight path="textarea/resize/Demo1">
      <template #tip>
        <!--可调节高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textareaResize')">
          <div>关闭调节元素</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/resize/Demo2">
      <template #tip>
        <!--可以调节元素的高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.textareaResizeD21')">
          <div>通过 <ApiLink name="textarea" prop="resize" /> 设置可调整尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/resize/Demo3">
      <template #tip>
        <!--可以调节元素的宽度-->
        <vxe-tip status="primary" :title="$t('app.compTips.textareaResizeD31')">
          <div>通过 <ApiLink name="textarea" prop="resize" /> 设置可调整尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/resize/Demo4">
      <template #tip>
        <!--可以调节元素的宽度和高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.textareaResizeD41')">
          <div>通过 <ApiLink name="textarea" prop="resize" /> 设置可调整尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
