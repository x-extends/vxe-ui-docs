<template>
  <div>
    <CodeLight path="timeline/icon/Demo1">
      <template #tip>
        <!--节点图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.timelineIcon')">
          <div>通过 <ApiLink name="timeline" prop="options" /> 选项中的 <code>icon</code>（或 <ApiLink name="timeline" prop="option-props" /> 自定义字段）设置节点图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
