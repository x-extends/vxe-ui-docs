<template>
  <div>
    <CodeLight path="countdown/format/Demo1">
      <template #tip>
        <!--格式化-->
        <vxe-tip status="primary" :title="$t('app.compMenu.countdownFormat')">
          <div>通过 <ApiLink name="countdown" prop="format" /> 自定义倒计时格式，格式中的时间字段会被替换为剩余时间，示例中格式为 HH:mm:ss，即显示为 时:分:秒</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/format/Demo2">
      <template #tip>
        <!--格式化内容-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownFormatD21')">
          <div>通过 <ApiLink name="countdown" prop="format" /> 设置格式，时间字段以外的文字原样保留，示例中显示为 倒计时：HH:mm:ss 秒后结束</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
