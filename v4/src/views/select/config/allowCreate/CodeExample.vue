<template>
  <div>
    <CodeLight path="select/config/allowCreate/Demo1">
      <template #tip>
        <!--可新增-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigAllowCreate')">
          <div>通过 <ApiLink name="select" prop="allow-create" /> 启用可新增功能，当搜索后选项不存在时，可以手动新增选项；当输入的值不在 <ApiLink name="select" prop="options" /> 选项中时，可以通过 <ApiLink name="select" prop="lazy-options" /> 来自定义。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.selectConfigAllowCreateD12')">
          <div>由于新增的数据是以输入值作为 value 的，应该避免输入值与选项列表中的值冲突，否则将会影响部分功能出问题</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
