<template>
  <div>
    <CodeLight path="notice-bar/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarSize')">
          <div>通过 <ApiLink name="notice-bar" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
