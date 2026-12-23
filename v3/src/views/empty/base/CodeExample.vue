<template>
  <div>
    <CodeLight path="empty/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.emptyBase')">
          <div>通过 <ApiLink name="empty" prop="content" /> 设置空数据提示文字，示例中显示为 没有更多数据了！</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="empty/base/Demo2">
      <template #tip>
        <!--默认文字-->
        <vxe-tip status="primary" :title="$t('app.compTips.emptyBaseD21')">
          <div>未设置 <ApiLink name="empty" prop="content" /> 时使用默认提示文字，示例中显示为 暂无数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
