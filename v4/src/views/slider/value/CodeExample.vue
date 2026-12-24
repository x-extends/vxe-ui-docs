<template>
  <div>
    <CodeLight path="slider/value/Demo1">
      <template #tip>
        <!--绑定值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.sliderValue')">
          <div>绑定值为数组类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="slider/value/Demo2">
      <template #tip>
        <!--绑定两个字段-->
        <vxe-tip status="primary" :title="$t('app.compTips.sliderValueD21')">
          <div>通过 <ApiLink name="slider" prop="start-value" /> 和 <ApiLink name="slider" prop="end-value" /> 绑定为2个字段值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
