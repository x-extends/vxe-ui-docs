<template>
  <div>
    <CodeLight path="scrollbar/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarBase')">
          <div>通过 <ApiLink name="scrollbar" prop="height" />, <ApiLink name="scrollbar" prop="width" /> 设置容器宽高</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Arrow Up ↑ | 匀速向上滚动数据 |
            | Arrow Down ↓ | 匀速向下滚动数据 |
            | Arrow Left ← | 匀速向左滚动数据 |
            | Arrow Right → | 匀速向右滚动数据 |
            | Page Up | 向上翻页滚动 |
            | Page Down | 向下翻页滚动 |
            | Spacebar | 翻页滚动 |
            | Home | 滚动到顶部 |
            | End | 滚动到底部 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="scrollbar/base/Demo2">
      <template #tip>
        <!--纵向滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.scrollbarBaseD21')">
          <div>演示 <ApiLink name="scrollbar" /> 的纵向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="scrollbar/base/Demo3">
      <template #tip>
        <!--横向滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.scrollbarBaseD31')">
          <div>演示 <ApiLink name="scrollbar" /> 的横向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
