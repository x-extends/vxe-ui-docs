<template>
  <div>
    <CodeLight path="print/page/basics/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printPageBasics')">
          <div>支持任意自定义每一页打印的内容</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.printPageBasicsD12')">
          <div>当使用分页打印时，由于非常灵活，可以自行精确控制到每一页，所以需要自行计算好每一页放的内容，超出将被忽略。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/basics/Demo2">
      <template #tip>
        <!--对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.printPageBasicsD21')">
          <div>通过 <ApiLink name="print" prop="align" /> 设置对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/basics/Demo3">
      <template #tip>
        <!--打印多张图片-->
        <vxe-tip status="primary" :title="$t('app.compTips.printPageBasicsD31')">
          <div>演示 <ApiLink name="print" /> 的打印多张图片</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
