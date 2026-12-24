<template>
  <div>
    <CodeLight path="link/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.linkTemplate')">
          <div>通过默认插槽自定义链接内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="link/template/Demo2">
      <template #tip>
        <!--图标插槽-->
        <vxe-tip status="primary" :title="$t('app.compTips.linkTemplateD21')">
          <div>通过 icon 插槽自定义链接图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
