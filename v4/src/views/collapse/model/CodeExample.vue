<template>
  <div>
    <CodeLight path="collapse/model/Demo1">
      <template #tip>
        <!--绑定值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.collapseModel')">
          <div>通过 v-model 绑定当前展开的面板，展开或收起时同步更新绑定值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
