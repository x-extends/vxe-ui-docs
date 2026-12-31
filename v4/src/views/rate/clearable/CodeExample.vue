<template>
  <div>
    <CodeLight path="rate/clearable/Demo1">
      <template #tip>
        <!--可清空-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rateClearable')">
          <div>通过 <ApiLink name="rate" prop="clearable" /> 设置可清空，再次点击当前分值即可清空评分</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
