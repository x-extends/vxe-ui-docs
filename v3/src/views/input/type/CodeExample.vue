<template>
  <div>
    <CodeLight path="input/type/Demo1">
      <template #tip>
        <!--类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputType')">
          <div>文本类型，type 默认值为 text</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="input/type/Demo2">
      <template #tip>
        <!--搜索类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.inputTypeD21')">
          <div>搜索类型，设置 type=search</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
