<template>
  <div>
    <CodeLight path="text/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textSize')">
          <div>通过 <ApiLink name="text" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
