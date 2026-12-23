<template>
  <div>
    <CodeLight path="list/template/content/Demo1">
      <template #tip>
        <!--自定义内容插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listTemplateContent')">
          <div>通过 content 插槽自定义每一行的内容，插槽参数为当前行数据，列表会自动处理虚拟滚动，示例中通过 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="height" /> 设置行高为 60 并渲染了头像、标题与描述</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
