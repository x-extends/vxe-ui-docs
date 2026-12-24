<template>
  <div>
    <CodeLight path="image/base/Demo1">
      <template #tip>
        <!--设置宽高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageBase')">
          <div>通过 <ApiLink name="image" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="image/base/Demo2">
      <template #tip>
        <!--设置高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.imageBaseD21')">
          <div>通过 <ApiLink name="image" prop="height" /> 设置高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
