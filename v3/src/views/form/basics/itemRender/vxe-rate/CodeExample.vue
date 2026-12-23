<template>
  <div>
    <CodeLight path="form/basics/itemRender/vxe-rate/Demo1">
      <template #tip>
        <!--VxeRate 评分-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsItemRenderVxeRate')">
          <div>通过 <ApiLink name="form" prop="item-render" /> 设置自定义渲染</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
