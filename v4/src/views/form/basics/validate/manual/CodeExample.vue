<template>
  <div>
    <CodeLight path="form/basics/validate/manual/Demo1">
      <template #tip>
        <!--手动调用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsValidateManual')">
          <div>通过调用 <ApiLink name="form" prop="validate" /> 方法手动校验，校验失败会返回错误字段信息，校验成功则不返回值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/validate/manual/Demo2">
      <template #tip>
        <!--带边框样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsValidateManualD21')">
          <div>通过 <ApiLink name="form" prop="border" /> 开启边框显示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/validate/manual/Demo3">
      <template #tip>
        <!--清除校验结果-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsValidateManualD31')">
          <div>通过调用 <ApiLink name="form" prop="clearValidate" /> 方法清除校验结果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
