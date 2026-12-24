<template>
  <div>
    <CodeLight path="row/gutter/Demo1">
      <template #tip>
        <!--间距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rowGutter')">
          <div>通过 <ApiLink name="row" prop="gutter" /> 设置间距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="row/gutter/Demo2">
      <template #tip>
        <!--上下间距-->
        <vxe-tip status="primary" :title="$t('app.compTips.rowGutterD21')">
          <div>演示 <ApiLink name="row" /> 的上下间距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
