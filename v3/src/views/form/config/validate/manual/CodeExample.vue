<template>
  <div>
    <CodeLight path="form/config/validate/manual/Demo1">
      <template #tip>
        <!--手动调用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigValidateManual')">
          <div>通过调用 <ApiLink name="form" prop="validate" /> 方法手动校验，校验失败会返回错误字段信息，校验成功则不返回值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/validate/manual/Demo2">
      <template #tip>
        <!--带边框样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigValidateManualD21')">
          <div>演示 <ApiLink name="form" /> 的带边框样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/validate/manual/Demo3">
      <template #tip>
        <!--校验指定字段-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigValidateManualD31')">
          <div>通过调用 <ApiLink name="form" prop="validateField" /> 校验指定的字段，通过调用 <ApiLink name="form" prop="clearValidate" /> 清除校验结果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
