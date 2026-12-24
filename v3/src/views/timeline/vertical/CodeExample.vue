<template>
  <div>
    <CodeLight path="timeline/vertical/Demo1">
      <template #tip>
        <!--布局方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.timelineVertical')">
          <div>通过 <ApiLink name="timeline" prop="vertical" /> 设置垂直布局或横向布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
