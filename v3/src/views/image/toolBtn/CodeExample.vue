<template>
  <div>
    <CodeLight path="image/toolBtn/Demo1">
      <template #tip>
        <!--工具栏按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageToolBtn')">
          <div>通过设置 <ApiLink name="image" prop="toolbar-config" /> 来自定义</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="image/toolBtn/Demo2">
      <template #tip>
        <!--下载按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.imageToolBtnD21')">
          <div>演示 <ApiLink name="image" /> 的下载按钮</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.imageToolBtnD22')">
          <div>如果启用下载功能，则需要注意图片路径是否允许跨域请求，如果不支持跨域则无法下载</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
