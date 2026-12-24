<template>
  <div>
    <CodeLight path="rate/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rateSize')">
          <div>通过 <ApiLink name="rate" prop="size" /> 设置评分组件的尺寸大小</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
