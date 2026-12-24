<template>
  <div>
    <CodeLight path="gantt/base/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseSize')">
          <div>可以设置大小尺寸：medium / small / mini</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/size/Demo2">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseSizeD21')">
          <div>通过设置 <ApiLink name="gantt" prop="size" />="medium" 调整甘特图为中等尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/size/Demo3">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseSizeD31')">
          <div>通过设置 <ApiLink name="gantt" prop="size" />="small" 调整甘特图为小尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/size/Demo4">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseSizeD41')">
          <div>通过设置 <ApiLink name="gantt" prop="size" />="mini" 调整甘特图为迷你尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
