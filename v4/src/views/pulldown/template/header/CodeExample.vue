<template>
  <div>
    <CodeLight path="pulldown/template/header/Demo1">
      <template #tip>
        <!--自定义头部插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownTemplateHeader')">
          <div>通过 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="trigger" /> 设置点击触发，使用 header 插槽自定义面板头部内容，示例中头部放置了两个按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
