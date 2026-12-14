<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #task-bar-overview="{ row }">
        <div class="custom-task-bar" :style="{ backgroundColor: row.bgColor }">
          <div class="custom-task-txt">总进度：{{ row.progress }}%</div>
        </div>
      </template>

      <template #task-bar="{ row }">
        <div class="custom-task-bar" :style="{ backgroundColor: row.bgColor }">
          <div>
            <vxe-image :src="row.imgUrl" height="30" circle></vxe-image>
          </div>
          <div>
            <div class="custom-task-txt">{{ row.title }}</div>
            <div class="custom-task-txt">已完成：{{ row.progress }}%</div>
          </div>
        </div>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps, VxeGanttTaskType } from 'vxe-gantt'

interface RowVO {
  id: number
  parentId: number | null
  title: string
  start: string
  end: string
  progress: number
  imgUrl: string
  type?: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 500,
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId'
      },
      taskBarSubviewConfig: {
        showOverview: true
      },
      taskBarConfig: {
        showContent: true,
        barStyle: {
          round: true
        }
      },
      taskViewConfig: {
        tableStyle: {
          width: 380
        }
      },
      columns: [
        { field: 'title', title: '任务名称', minWidth: 140, treeNode: true },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, parentId: null, title: '项目启动', start: '', end: '', progress: 83, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar3.jpeg', type: VxeGanttTaskType.Subview },
        { id: 10002, parentId: 10001, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 84, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar5.jpeg' },
        { id: 10003, parentId: null, title: '产品设计', start: '', end: '', progress: 85, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar2.jpeg', type: VxeGanttTaskType.Subview },
        { id: 10004, parentId: 10003, title: '原型评审', start: '2024-03-05', end: '2024-03-08', progress: 92, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar1.jpeg' },
        { id: 10005, parentId: 10003, title: 'UI 设计', start: '', end: '', progress: 80, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar8.jpeg', type: VxeGanttTaskType.Subview },
        { id: 10006, parentId: 10003, title: '前端开发', start: '2024-03-13', end: '2024-03-21', progress: 80, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar9.jpeg' },
        { id: 10007, parentId: 10005, title: '后端开发', start: '2024-03-22', end: '2024-03-24', progress: 74, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar3.jpeg' },
        { id: 10008, parentId: null, title: '接口联调', start: '', end: '', progress: 76, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar6.jpeg', type: VxeGanttTaskType.Subview },
        { id: 10009, parentId: 10008, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 76, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar7.jpeg' },
        { id: 10010, parentId: 10008, title: '上线部署', start: '', end: '', progress: 92, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar5.jpeg', type: VxeGanttTaskType.Subview },
        { id: 10011, parentId: 10008, title: '用户验收', start: '', end: '', progress: 83, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar4.jpeg', type: VxeGanttTaskType.Subview },
        { id: 10012, parentId: null, title: '性能优化', start: '2024-03-29', end: '2024-04-01', progress: 82, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar7.jpeg' },
        { id: 10013, parentId: 10010, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 71, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar2.jpeg' },
        { id: 10014, parentId: 10010, title: '版本复盘', start: '2024-03-12', end: '2024-03-16', progress: 82, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar1.jpeg' },
        { id: 10015, parentId: 10011, title: '功能测试', start: '2024-03-18', end: '2024-03-19', progress: 87, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar2.jpeg' },
        { id: 10016, parentId: 10011, title: '灰度发布', start: '2024-03-20', end: '2024-03-22', progress: 92, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar6.jpeg' },
        { id: 10017, parentId: 10011, title: '需求变更确认', start: '2024-03-24', end: '2024-03-29', progress: 75, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar7.jpeg' },
        { id: 10018, parentId: null, title: '项目总结', start: '', end: '', progress: 79, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar8.jpeg', type: VxeGanttTaskType.Subview },
        { id: 10019, parentId: 10018, title: '培训支持', start: '2024-03-20', end: '2024-03-22', progress: 92, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar8.jpeg' },
        { id: 10020, parentId: 10018, title: '问题修复', start: '2024-03-23', end: '2024-03-25', progress: 85, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar7.jpeg' },
        { id: 10021, parentId: 10018, title: '文档编写', start: '2024-03-26', end: '2024-03-29', progress: 74, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar9.jpeg' },
        { id: 10022, parentId: null, title: '环境搭建', start: '2024-03-19', end: '2024-03-26', progress: 78, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar4.jpeg' },
        { id: 10023, parentId: null, title: '运维监控', start: '', end: '', progress: 96, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar3.jpeg', type: VxeGanttTaskType.Subview },
        { id: 10024, parentId: 10023, title: '数据迁移', start: '2024-03-09', end: '2024-03-16', progress: 84, imgUrl: 'https://vxeui.com/resource/avatarImg/avatar5.jpeg' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>

<style lang="scss" scoped>
.custom-task-bar {
  display: flex;
  flex-direction: row;
  padding: 2px 6px;
  width: 100%;
  font-size: 12px;
}
.custom-task-txt {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
