<template>
  <div>
    <CodeLight path="list/radio/handleManual/Demo1">
      <template #tip>
        <!--手动操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listRadioHandleManual')">
          <div>直接修改绑定的 <ApiLink name="list" prop="check-row-key" /> 变量就可以双向同步单选的选中状态，示例中通过按钮演示选中、取消与获取已选主键</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="list/radio/handleManual/Demo2">
      <template #tip>
        <!--调用方法-->
        <vxe-tip status="primary" :title="$t('app.compTips.listRadioHandleManualD21')">
          <div>通过调用列表实例的方法操作单选状态，示例中调用 setRadioRowByKey 选中、clearRadioRow 清空、getRadioRowKey 获取已选主键</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
