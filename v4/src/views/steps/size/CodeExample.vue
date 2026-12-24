<template>
  <div>
    <CodeLight path="steps/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.stepsSize')">
          <div>通过 <ApiLink name="steps" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="steps/size/Demo2">
      <template #tip>
        <!--横向布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.stepsSizeD21')">
          <div>通过 <ApiLink name="steps" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
