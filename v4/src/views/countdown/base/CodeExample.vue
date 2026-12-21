<template>
  <div>
    <CodeLight path="countdown/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.countdownBase')">
          <div>通过 v-model 指定毫秒数来启动倒计时</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo2">
      <template #tip>
        <!--分秒-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownBaseD21')">
          <div>设置的毫秒数大于等于 1 分钟且小于 1 小时时，显示分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo3">
      <template #tip>
        <!--时分秒-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownBaseD31')">
          <div>设置的毫秒数大于等于 1 小时且小于 1 天时，显示时分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo4">
      <template #tip>
        <!--天时分秒-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownBaseD41')">
          <div>设置的毫秒数大于等于 1 天且小于 31 天时，显示天时分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo5">
      <template #tip>
        <!--月天时分秒-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownBaseD51')">
          <div>设置的毫秒数大于等于 31 天且小于 366 天时，显示月天时分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/base/Demo6">
      <template #tip>
        <!--年月天时分秒-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownBaseD61')">
          <div>设置的毫秒数大于等于 366 天时，显示年月天时分秒</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
