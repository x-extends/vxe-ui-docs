<template>
  <div>
    <CodeLight path="button/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonSize')">
          <div>通过 <ApiLink name="button" prop="size" /> 来设置尺寸大小</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/size/Demo2">
      <template #tip>
        <!--普通按钮尺寸-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonSizeD21')">
          <div>通过 <ApiLink name="button" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/size/Demo3">
      <template #tip>
        <!--下拉按钮尺寸-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonSizeD31')">
          <div>通过 <ApiLink name="button" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
