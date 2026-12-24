<template>
  <div>
    <CodeLight path="gantt/validate/mode/Demo1">
      <template #tip>
        <!--校验模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttValidateMode')">
          <div>通过校验配置切换错误提示模式，可选择单个错误提示或全部错误提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/validate/mode/Demo2">
      <template #tip>
        <!--校验模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttValidateModeD21')">
          <div>通过设置 <ApiLink name="gantt" prop="valid-config" />.<ApiLink name="gantt" prop="mode" />='full' 设置为同时多个错误提示模式，调用 fullValidate 方法校验，用法是一样的。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
