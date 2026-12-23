<template>
  <div>
    <CodeLight path="list/base/itemHeight/Demo1">
      <template #tip>
        <!--行高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listBaseItemHeight')">
          <div>通过 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="height" /> 设置列表每一项的高度，支持数字与字符串格式，示例中通过单选按钮动态切换行高，方便对比不同高度下的显示效果</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="list/base/itemHeight/Demo2">
      <template #tip>
        <!--自定义行样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.listBaseItemHeightD21')">
          <div>通过 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="className" /> 为每一行设置自定义类名，再结合 CSS 设置每一项的高度或其他样式，示例中通过自定义样式改变了行高与文字颜色</div>
          <div><ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="className" /> 也支持回调函数形式，可以根据行数据动态计算类名</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
