<template>
  <div>
    <CodeLight path="text-ellipsis/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textEllipsisSize')">
          <div>通过 <ApiLink name="text-ellipsis" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
