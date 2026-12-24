<template>
  <div>
    <CodeLight path="rate/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rateBase')">
          <div>通过 <ApiLink name="rate" prop="model-value" /> 设置评分值，点击星星即可评分</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="rate/base/Demo2">
      <template #tip>
        <!--只读状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.rateBaseD21')">
          <div>通过 <ApiLink name="rate" prop="readonly" /> 设置只读，评分不能修改</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="rate/base/Demo3">
      <template #tip>
        <!--评分事件-->
        <vxe-tip status="primary" :title="$t('app.compTips.rateBaseD31')">
          <div>点击星星会触发 <ApiLink name="rate" prop="change" /> 事件，示例中点击后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
