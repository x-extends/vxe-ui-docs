<template>
  <div>
    <CodeLight path="checkbox/group/Demo1">
      <template #tip>
        <!--复选组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxGroup')">
          <div>演示 <ApiLink name="checkbox-group" /> 的复选组</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="checkbox/group/Demo2">
      <template #tip>
        <!--只读状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.checkboxGroupD21')">
          <div>通过 <ApiLink name="checkbox-group" prop="readonly" /> 开启只读状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="checkbox/group/Demo3">
      <template #tip>
        <!--禁用状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.checkboxGroupD31')">
          <div>通过 <ApiLink name="checkbox-group" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
