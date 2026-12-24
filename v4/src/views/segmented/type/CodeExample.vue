<template>
  <div>
    <CodeLight path="segmented/type/Demo1">
      <template #tip>
        <!--类型样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.segmentedType')">
          <div>演示 <ApiLink name="segmented" /> 的类型样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="segmented/type/Demo2">
      <template #tip>
        <!--圆角样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.segmentedTypeD21')">
          <div>通过 <ApiLink name="segmented" prop="type" /> 设置类型</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="segmented/type/Demo3">
      <template #tip>
        <!--内边距样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.segmentedTypeD31')">
          <div>通过 <ApiLink name="segmented" prop="type" /> 设置类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
