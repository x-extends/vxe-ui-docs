<template>
  <div>
    <CodeLight path="timeline/reverse/Demo1">
      <template #tip>
        <!--逆序排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.timelineReverse')">
          <div>通过 <ApiLink name="timeline" prop="reverse" /> 是否逆序排序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
