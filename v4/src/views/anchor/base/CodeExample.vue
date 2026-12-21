<template>
  <div>
    <CodeLight path="anchor/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.anchorBase')">
          <div>通过 <ApiLink name="anchor" prop="container" /> 指定滚动容器，点击 <ApiLink name="anchor-link" prop="href" /> 链接定位到对应内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="anchor/base/Demo2">
      <template #tip>
        <!--双向绑定-->
        <vxe-tip status="primary" :title="$t('app.compTips.anchorBaseD21')">
          <div>通过 v-model 绑定当前激活项，点击链接后会同步更新绑定值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
