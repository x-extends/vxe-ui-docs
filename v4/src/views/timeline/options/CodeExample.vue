<template>
  <div>
    <CodeLight path="timeline/options/Demo1">
      <template #tip>
        <!--配置式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.timelineOptions')">
          <div>通过 <ApiLink name="timeline" prop="options" /> 配置列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
