<template>
  <div>
    <CodeLight path="timeline/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.timelineSize')">
          <div>通过 <ApiLink name="timeline" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="timeline/size/Demo2">
      <template #tip>
        <!--横向布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.timelineSizeD21')">
          <div>通过 <ApiLink name="timeline" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
