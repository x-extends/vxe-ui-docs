<template>
  <div>
    <CodeLight path="list/drag/sort/Demo1">
      <template #tip>
        <!--拖拽调整行顺序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDragSort')">
          <div>通过设置 <ApiLink name="list" prop="drag-config" /> 启用行拖拽排序功能，示例中点击顶部的获取数据按钮，拖拽调整顺序后可以在控制台查看排序后的数据</div>
        </vxe-tip>
        <!--主键要求-->
        <vxe-tip status="error" :title="$t('app.compTips.listDragSortD12')">
          <div>启用拖拽排序必须通过 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="keyField" /> 设置唯一主键，并开启 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="useKey" /></div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | MouseLeft | 移动到指定行的上面或者下面 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
