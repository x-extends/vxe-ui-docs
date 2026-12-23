<template>
  <div>
    <CodeLight path="list/other/vn/Demo1">
      <template #tip>
        <!--纵向虚拟列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listOtherVn')">
          <div>将大数组按需切割成可视区 items 条数进行渲染，拥有最高性能的虚拟列表渲染能力，使渲染性能大幅提升。示例中开启 <ApiLink name="list" prop="virtual-y-config" />.<ApiLink name="list" prop="enabled" /> 并将 <ApiLink name="list" prop="virtual-y-config" />.<ApiLink name="list" prop="gt" /> 设置为 0 表示总是启用虚拟滚动，<ApiLink name="list" prop="virtual-y-config" />.<ApiLink name="list" prop="sItem" /> 指定列表项的选择器，可以点击按钮加载不同数量的数据对比渲染耗时</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
