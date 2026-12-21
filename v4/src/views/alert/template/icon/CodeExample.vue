<template>
  <div>
    <CodeLight path="alert/template/icon/Demo1">
      <template #tip>
        <!--图标插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.alertTemplateIcon')">
          <div>通过 icon 插槽自定义图标，无需设置 show-icon 也可显示图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
