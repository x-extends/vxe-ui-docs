<template>
  <div>
    <CodeLight path="print/page/header/Demo1">
      <template #tip>
        <!--页眉/标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printPageHeader')">
          <div>显示标题</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/header/Demo2">
      <template #tip>
        <!--自定义页眉-->
        <vxe-tip status="primary" :title="$t('app.compTips.printPageHeaderD21')">
          <div>通过自定义插槽实现页眉，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/header/Demo3">
      <template #tip>
        <!--将页码显示在页眉上方-->
        <vxe-tip status="primary" :title="$t('app.compTips.printPageHeaderD31')">
          <div>演示 <ApiLink name="print" /> 的将页码显示在页眉上方</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
