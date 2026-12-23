<template>
  <div>
    <CodeLight path="list/template/header/Demo1">
      <template #tip>
        <!--自定义顶部插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listTemplateHeader')">
          <div>通过 header 插槽自定义列表顶部内容，示例中在列表顶部放置了一条公告栏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
