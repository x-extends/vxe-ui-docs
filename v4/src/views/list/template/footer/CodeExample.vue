<template>
  <div>
    <CodeLight path="list/template/footer/Demo1">
      <template #tip>
        <!--自定义底部插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listTemplateFooter')">
          <div>通过 footer 插槽自定义列表底部内容，示例中在列表底部放置了一条公告栏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
