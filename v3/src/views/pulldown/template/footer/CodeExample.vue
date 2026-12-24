<template>
  <div>
    <CodeLight path="pulldown/template/footer/Demo1">
      <template #tip>
        <!--自定义尾部插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownTemplateFooter')">
          <div>通过 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="trigger" /> 设置点击触发，使用 footer 插槽自定义面板尾部内容，示例中尾部放置了两个按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
