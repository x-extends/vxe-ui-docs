<template>
  <div>
    <CodeLight path="card/template/Demo1">
      <template #tip>
        <!--自定义模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cardTemplate')">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="card/template/Demo2">
      <template #tip>
        <!--自定义模板不显示边距-->
        <vxe-tip status="primary" :title="$t('app.compTips.cardTemplateD21')">
          <div>在自定义模板的基础上，通过 <ApiLink name="card" prop="padding" /> 关闭边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="card/template/Demo3">
      <template #tip>
        <!--自定义头部插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.cardTemplateD31')">
          <div>通过 header 插槽自定义头部区域，替代默认的标题与附加内容渲染</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
