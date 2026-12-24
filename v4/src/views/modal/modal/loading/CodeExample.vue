<template>
  <div>
    <CodeLight path="modal/modal/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalLoading')">
          <div>通过 <ApiLink name="modal" prop="loading" /> 设置为加载中状态，内容区和确认按钮将不可操作</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
