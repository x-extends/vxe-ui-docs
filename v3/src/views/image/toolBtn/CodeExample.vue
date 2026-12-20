<template>
  <div>
    <CodeLight path="image/toolBtn/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义工具栏按钮">
          <div>通过设置 <ApiLink name="image" prop="toolbar-config" /> 来自定义</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="image/toolBtn/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="下载按钮">
          <div>演示 <ApiLink name="image" /> 的下载按钮</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>如果启用下载功能，则需要注意图片路径是否允许跨域请求，如果不支持跨域则无法下载</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
