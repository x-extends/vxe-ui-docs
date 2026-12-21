<template>
  <div>
    <CodeLight path="countdown/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.countdownEvents')">
          <div>倒计时开始会触发 <ApiLink name="countdown" prop="start" /> 事件，倒计时结束会触发 <ApiLink name="countdown" prop="end" /> 事件，示例中触发后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/events/Demo2">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownEventsD21')">
          <div>监听 <ApiLink name="countdown" prop="start" /> 与 <ApiLink name="countdown" prop="end" /> 事件，点击重置按钮后倒计时重新开始，再次触发开始与结束事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
