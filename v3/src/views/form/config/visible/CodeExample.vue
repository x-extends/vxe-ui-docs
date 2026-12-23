<template>
  <div>
    <CodeLight path="form/config/visible/Demo1">
      <template #tip>
        <!--显示与隐藏项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigVisible')">
          <div>通过调用 <ApiLink name="form" prop="showItem" />, <ApiLink name="form" prop="hideItem" /> 方法来设置是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/visible/Demo2">
      <template #tip>
        <!--自定义显示与隐藏-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigVisibleD21')">
          <div>通过 <ApiLink name="form-item" prop="visibleMethod" /> 自定义表单项是否显示，当需要进行判断逻辑时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
