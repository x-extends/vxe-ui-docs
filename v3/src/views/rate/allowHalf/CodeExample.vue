<template>
  <div>
    <CodeLight path="rate/allowHalf/Demo1">
      <template #tip>
        <!--允许半选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rateAllowHalf')">
          <div>通过 <ApiLink name="rate" prop="allow-half" /> 开启半选，可配合 <ApiLink name="rate" prop="max" /> 使用，示例中为 10 颗星、3.5 分</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
