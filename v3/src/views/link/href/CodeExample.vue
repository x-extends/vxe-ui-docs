<template>
  <div>
    <CodeLight path="link/href/Demo1">
      <template #tip>
        <!--超链接-->
        <vxe-tip status="primary" :title="$t('app.compMenu.linkHref')">
          <div>通过 <ApiLink name="link" prop="href" /> 设置链接地址，通过 <ApiLink name="link" prop="target" /> 设置打开方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="link/href/Demo2">
      <template #tip>
        <!--悬停提示-->
        <vxe-tip status="primary" :title="$t('app.compTips.linkHrefD21')">
          <div>通过 <ApiLink name="link" prop="title" /> 设置鼠标悬停提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
