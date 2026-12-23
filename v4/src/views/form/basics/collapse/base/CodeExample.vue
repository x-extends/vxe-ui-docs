<template>
  <div>
    <CodeLight path="form/basics/collapse/base/Demo1">
      <template #tip>
        <!--展开与收起-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsCollapseBase')">
          <div>当表单很多的时候，不希望默认显示全部，这个时候就可以开启表单折叠功能。通过设置 <ApiLink name="form-item" prop="folding" /> 为可折叠表单项与 <ApiLink name="form-item" prop="collapse-node" /> 设置折叠表单项，就可以自动启用表单项的折叠功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/collapse/base/Demo2">
      <template #tip>
        <!--手动展开与收起-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsCollapseBaseD21')">
          <div>通过设置 <ApiLink name="form" prop="collapseStatus" /> 为 false，调用 <ApiLink name="form" prop="toggleCollapse" /> 方法手动控制展开与收起</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
