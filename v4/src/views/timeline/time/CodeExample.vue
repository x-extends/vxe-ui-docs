<template>
  <div>
    <CodeLight path="timeline/time/Demo1">
      <template #tip>
        <!--时间-->
        <vxe-tip status="primary" :title="$t('app.compMenu.timelineTime')">
          <div>通过 <ApiLink name="timeline" prop="options" /> 选项中的 <code>time</code> 设置时间，或通过 <code>#time</code> 插槽自定义时间内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
