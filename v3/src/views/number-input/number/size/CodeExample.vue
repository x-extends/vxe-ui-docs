<template>
  <div>
    <CodeLight path="number-input/number/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputNumberSize')">
          <div>通过 <ApiLink name="number-input" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
