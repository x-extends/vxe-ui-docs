<template>
  <div>
    <CodeLight path="space/separator/Demo1">
      <template #tip>
        <!--间隔符-->
        <vxe-tip status="primary" :title="$t('app.compMenu.spaceSeparator')">
          <div>通过 <ApiLink name="space" prop="separator" /> 设置间隔符</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="space/separator/Demo2">
      <template #tip>
        <!--使用插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.spaceSeparatorD21')">
          <div>通过自定义插槽实现使用内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
