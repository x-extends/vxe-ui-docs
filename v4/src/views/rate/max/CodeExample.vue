<template>
  <div>
    <CodeLight path="rate/max/Demo1">
      <template #tip>
        <!--星星总数-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rateMax')">
          <div>通过 <ApiLink name="rate" prop="max" /> 设置星星总数，默认 5 颗，示例中为 10 颗</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
