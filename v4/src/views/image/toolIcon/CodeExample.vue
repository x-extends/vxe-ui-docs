<template>
  <div>
    <CodeLight path="image/toolIcon/Demo1">
      <template #tip>
        <!--工具栏图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageToolIcon')">
          <div>通过设置 <ApiLink name="image" prop="toolbar-config" /> 中各按钮的 icon 属性自定义工具栏按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
