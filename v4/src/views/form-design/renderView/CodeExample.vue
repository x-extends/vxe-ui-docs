<template>
  <div>
    <CodeLight path="form-design/renderView/Demo1">
      <template #tip>
        <!--生成表单视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formDesignRenderView')">
          <div>点击按钮，通过 <ApiLink name="form-design" prop="getConfig" /> 获取表单设计器的 JSON 数据，传给 vxe-form-view 渲染表单</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
