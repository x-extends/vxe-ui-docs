<template>
  <div>
    <CodeLight path="button/dropdown/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonDropdownTemplate')">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/template/Demo2">
      <template #tip>
        <!--文本模式的插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDropdownTemplateD21')">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
