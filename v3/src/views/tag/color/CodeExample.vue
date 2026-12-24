<template>
  <div>
    <CodeLight path="tag/color/Demo1">
      <template #tip>
        <!--颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tagColor')">
          <div>通过自定义插槽实现颜色，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tag/color/Demo2">
      <template #tip>
        <!--自定义任意颜色和字体颜色-->
        <vxe-tip status="primary" :title="$t('app.compTips.tagColorD21')">
          <div>通过自定义插槽实现任意颜色和字体颜色，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
