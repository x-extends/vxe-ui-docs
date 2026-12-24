<template>
  <div>
    <CodeLight path="modal/confirm/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalConfirmTemplate')">
          <div>自定义插槽模板，可以非常灵活的自定义各种模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/confirm/template/Demo2">
      <template #tip>
        <!--自定义 JSX 模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalConfirmTemplateD21')">
          <div>通过自定义插槽实现JSX 模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
