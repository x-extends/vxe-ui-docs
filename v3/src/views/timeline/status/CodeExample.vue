<template>
  <div>
    <CodeLight path="timeline/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.timelineStatus')">
          <div>通过 <ApiLink name="timeline" prop="options" /> 选项中的 <code>status</code>（或 <ApiLink name="timeline" prop="option-props" /> 自定义字段）设置节点状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
