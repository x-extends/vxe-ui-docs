<template>
  <div>
    <CodeLight path="segmented/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.segmentedSize')">
          <div>通过 <ApiLink name="segmented" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
