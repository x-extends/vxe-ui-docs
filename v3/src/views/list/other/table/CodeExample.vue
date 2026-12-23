<template>
  <div>
    <CodeLight path="list/other/table/Demo1">
      <template #tip>
        <!--实现轻量级虚拟表格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listOtherTable')">
          <div>将大数组按需切割成可视区 items 条数进行渲染，拥有最高性能的虚拟列表渲染能力，使渲染性能大幅提升。示例中开启 <ApiLink name="list" prop="virtual-y-config" />.<ApiLink name="list" prop="enabled" /> 并通过 <ApiLink name="list" prop="virtual-y-config" />.<ApiLink name="list" prop="sItem" /> 指定行的选择器，用原生 table 渲染表格内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="list/other/table/Demo2">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compTips.listOtherTableD21')">
          <div>实现带冻结列的表格，在虚拟列表的基础上结合 CSS sticky 定位冻结首列与末列，横向滚动时首列固定在左侧、末列固定在右侧</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
