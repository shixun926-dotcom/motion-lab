// 由 tools/split-legacy.mjs 生成，勿手改
export const SETS = [
  {
    "id": "a",
    "name": "基础交互",
    "demos": [
      {
        "no": "01",
        "group": "a",
        "title": "关注按钮",
        "desc": [
          "加号变成对勾",
          "宽度随文字弹性收缩"
        ],
        "states": [
          "关注",
          "已关注"
        ],
        "act": "第一幕 · 形",
        "ghost": "关",
        "icon": "<rect x=\"4\" y=\"8.4\" width=\"16\" height=\"7.2\" rx=\"3.6\"/><path d=\"M10.4 10.4v3.2M8.8 12h3.2\"/>",
        "dir": "a-01",
        "path": "demos/a-01"
      },
      {
        "no": "02",
        "group": "a",
        "title": "牛顿摆",
        "desc": [
          "动量沿球链逐拍传递",
          "每球延迟 100ms 接力"
        ],
        "states": [
          "静止",
          "释放"
        ],
        "act": "第一幕 · 形",
        "ghost": "牛",
        "icon": "<path d=\"M3.5 4h17\"/><path d=\"M8 4v8.6M12 4v8.6M16 4v8.6\"/><circle cx=\"8\" cy=\"14.4\" r=\"1.7\"/><circle cx=\"12\" cy=\"14.4\" r=\"1.7\"/><circle cx=\"16\" cy=\"14.4\" r=\"1.7\"/>",
        "dir": "a-02",
        "path": "demos/a-02"
      },
      {
        "no": "03",
        "group": "a",
        "title": "密码强度",
        "desc": [
          "分段按强度逐格点亮",
          "色彩与标签同步切换"
        ],
        "states": [
          "弱",
          "强"
        ],
        "act": "第一幕 · 形",
        "ghost": "密",
        "icon": "<path d=\"M4 9.5h3.2M9 9.5h3.2M14 9.5h3.2M19 9.5h1.5\"/><path d=\"M4 15h16\" opacity=\".35\"/>",
        "dir": "a-03",
        "path": "demos/a-03"
      },
      {
        "no": "04",
        "group": "a",
        "title": "角标",
        "desc": [
          "未读数弹出并放大",
          "铃身回摆两次衰减"
        ],
        "states": [
          "0",
          "新消息"
        ],
        "act": "第一幕 · 形",
        "ghost": "角",
        "icon": "<path d=\"M12 3.6a4.8 4.8 0 0 1 4.8 4.8v3.2l1.5 2.4H5.7L7.2 11.6V8.4A4.8 4.8 0 0 1 12 3.6Z\"/><path d=\"M10.4 17.4a1.75 1.75 0 0 0 3.2 0\"/>",
        "dir": "a-04",
        "path": "demos/a-04"
      },
      {
        "no": "05",
        "group": "a",
        "title": "底部弹层",
        "desc": [
          "沿底边弹性上滑",
          "内容行逐条跟进"
        ],
        "states": [
          "收起",
          "展开"
        ],
        "act": "第二幕 · 动",
        "ghost": "层",
        "icon": "<rect x=\"7.5\" y=\"3.2\" width=\"9\" height=\"17.6\" rx=\"2\"/><path d=\"M10.2 7.4h3.6M10.2 10.6h3.6M10.2 13.8h3.6\"/>",
        "dir": "a-05",
        "path": "demos/a-05"
      },
      {
        "no": "06",
        "group": "a",
        "title": "麦克风静音",
        "desc": [
          "斜线随手势划入",
          "电平柱逐根压平"
        ],
        "states": [
          "录音中",
          "静音"
        ],
        "act": "第二幕 · 动",
        "ghost": "静",
        "icon": "<rect x=\"10.2\" y=\"4.2\" width=\"3.6\" height=\"7.4\" rx=\"1.8\"/><path d=\"M7.6 10.4a4.4 4.4 0 0 0 8.8 0\"/><path d=\"M12 14.8v2.6\"/><path d=\"M4.6 4.6 19.4 19.4\" opacity=\".55\"/>",
        "dir": "a-06",
        "path": "demos/a-06"
      },
      {
        "no": "07",
        "group": "a",
        "title": "地图选点",
        "desc": [
          "标记落地回弹",
          "波纹在落点扩散"
        ],
        "states": [
          "默认",
          "已选点"
        ],
        "act": "第二幕 · 动",
        "ghost": "点",
        "icon": "<path d=\"M3.6 6.6 9 4.8l6 1.8 5.4-1.8v12.6L15 19.2 9 17.4l-5.4 1.8V6.6Z\"/><path d=\"M12 8.2a2.3 2.3 0 0 1 2.3 2.3c0 1.8-2.3 4.2-2.3 4.2s-2.3-2.4-2.3-4.2A2.3 2.3 0 0 1 12 8.2Z\"/>",
        "dir": "a-07",
        "path": "demos/a-07"
      },
      {
        "no": "08",
        "group": "a",
        "title": "故事进度",
        "desc": [
          "圆环按时间匀速推进",
          "结束瞬间外发光"
        ],
        "states": [
          "待看",
          "播放中"
        ],
        "act": "第二幕 · 动",
        "ghost": "故",
        "icon": "<circle cx=\"12\" cy=\"13.4\" r=\"5.2\"/><path d=\"M8.6 4.6h1.8M11.2 3.6h1.6M13.8 4.6h1.8\" opacity=\".7\"/>",
        "dir": "a-08",
        "path": "demos/a-08"
      },
      {
        "no": "09",
        "group": "a",
        "title": "表情回应",
        "desc": [
          "托盘弹性托出",
          "选中计数累加"
        ],
        "states": [
          "未回应",
          "已回应"
        ],
        "act": "第二幕 · 动",
        "ghost": "应",
        "icon": "<rect x=\"3.8\" y=\"9\" width=\"16.4\" height=\"6.8\" rx=\"3.4\"/><path d=\"M8 12.4h5\"/>",
        "dir": "a-09",
        "path": "demos/a-09"
      },
      {
        "no": "10",
        "group": "a",
        "title": "描边加载",
        "desc": [
          "虚线长度呼吸变化",
          "整体匀速旋转"
        ],
        "states": [
          "待机",
          "加载中"
        ],
        "act": "第二幕 · 动",
        "ghost": "载",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"7.6\" opacity=\".22\"/><path d=\"M12 4.4a7.6 7.6 0 0 1 7.6 7.6\"/>",
        "dir": "a-10",
        "path": "demos/a-10"
      },
      {
        "no": "11",
        "group": "a",
        "title": "输入校验",
        "desc": [
          "错误抖动并标红",
          "通过后对勾逐笔画出"
        ],
        "states": [
          "空",
          "校验通过"
        ],
        "act": "第三幕 · 光",
        "ghost": "校",
        "icon": "<path d=\"M4 9.4h3.4M8.8 9.4h3.4M13.6 9.4h3.4M18.4 9.4h1.6\"/><path d=\"M4 15h16\"/>",
        "dir": "a-11",
        "path": "demos/a-11"
      },
      {
        "no": "12",
        "group": "a",
        "title": "在线状态",
        "desc": [
          "状态点换色收缩",
          "头像去色并降亮"
        ],
        "states": [
          "在线",
          "离开"
        ],
        "act": "第三幕 · 光",
        "ghost": "在",
        "icon": "<circle cx=\"11\" cy=\"11\" r=\"5.6\"/><circle cx=\"16.4\" cy=\"16.4\" r=\"2.7\" fill=\"currentColor\" stroke=\"none\"/>",
        "dir": "a-12",
        "path": "demos/a-12"
      },
      {
        "no": "13",
        "group": "a",
        "title": "搜索中",
        "desc": [
          "高光沿输入框扫过",
          "骨架行同步呼吸"
        ],
        "states": [
          "待机",
          "搜索中"
        ],
        "act": "第二幕 · 动",
        "ghost": "搜",
        "icon": "<circle cx=\"10.6\" cy=\"10.6\" r=\"4.6\"/><path d=\"M14 14l4.6 4.6\"/><path d=\"M3.2 8.6h2.2M3.2 12.6h2.2\" opacity=\".45\"/>",
        "dir": "a-13",
        "path": "demos/a-13"
      },
      {
        "no": "14",
        "group": "a",
        "title": "单选跳跳",
        "desc": [
          "选中项向上弹一次",
          "光环扩散后收束"
        ],
        "states": [
          "未选",
          "已选择"
        ],
        "act": "第二幕 · 动",
        "ghost": "选",
        "icon": "<circle cx=\"6\" cy=\"12\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\" opacity=\".55\"/><circle cx=\"18\" cy=\"12\" r=\"2.6\" opacity=\".55\"/>",
        "dir": "a-14",
        "path": "demos/a-14"
      },
      {
        "no": "15",
        "group": "a",
        "title": "面容识别",
        "desc": [
          "扫描线自上而下",
          "解锁后对勾落定"
        ],
        "states": [
          "待识别",
          "已解锁"
        ],
        "act": "第二幕 · 动",
        "ghost": "面",
        "icon": "<path d=\"M4 8.4V5.6a1.6 1.6 0 0 1 1.6-1.6h2.8M15.6 4h2.8A1.6 1.6 0 0 1 20 5.6v2.8M20 15.6v2.8a1.6 1.6 0 0 1-1.6 1.6h-2.8M8.4 20H5.6A1.6 1.6 0 0 1 4 18.4v-2.8\"/><path d=\"M9.4 10v1.6M14.6 10v1.6M9.8 15a3.2 3.2 0 0 0 4.4 0\"/>",
        "dir": "a-15",
        "path": "demos/a-15"
      },
      {
        "no": "16",
        "group": "a",
        "title": "展开全文",
        "desc": [
          "高度缓动而非跳变",
          "箭头随状态翻转"
        ],
        "states": [
          "收起",
          "展开"
        ],
        "act": "第三幕 · 光",
        "ghost": "展",
        "icon": "<path d=\"M4 5.4h16M4 9.4h16M4 13.4h11\"/><path d=\"M9.8 18.2 12 20.4l2.2-2.2\"/>",
        "dir": "a-16",
        "path": "demos/a-16"
      },
      {
        "no": "17",
        "group": "a",
        "title": "顶",
        "desc": [
          "箭头起跳三像素",
          "票数进位并放大"
        ],
        "states": [
          "128",
          "129"
        ],
        "act": "第三幕 · 光",
        "ghost": "顶",
        "icon": "<path d=\"M12 19.4V6.4M8 10.4 12 6.4l4 4\"/>",
        "dir": "a-17",
        "path": "demos/a-17"
      },
      {
        "no": "18",
        "group": "a",
        "title": "音量",
        "desc": [
          "电平柱依次压平",
          "斜线自缺口划入"
        ],
        "states": [
          "有声",
          "静音"
        ],
        "act": "第三幕 · 光",
        "ghost": "音",
        "icon": "<path d=\"M4 9.6v4.8h2.6L10 17.2V6.8L6.6 9.6H4Z\"/><path d=\"M13.4 15.4v-4M16.4 17.4V9.6M19.4 15.8v-2.6\" opacity=\".65\"/>",
        "dir": "a-18",
        "path": "demos/a-18"
      },
      {
        "no": "19",
        "group": "a",
        "title": "回顶部",
        "desc": [
          "列表整体上移回位",
          "按钮轻抬一下"
        ],
        "states": [
          "滚动中",
          "已回顶"
        ],
        "act": "第三幕 · 光",
        "ghost": "回",
        "icon": "<rect x=\"6.2\" y=\"3\" width=\"11.6\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"15.4\" r=\"3\"/><path d=\"M12 17V13.8M10.6 15 12 13.6l1.4 1.4\"/>",
        "dir": "a-19",
        "path": "demos/a-19"
      },
      {
        "no": "20",
        "group": "a",
        "title": "拖放上传",
        "desc": [
          "虚线框向内吸附",
          "进度条填满后出道"
        ],
        "states": [
          "等待文件",
          "已上传"
        ],
        "act": "第三幕 · 光",
        "ghost": "传",
        "icon": "<rect x=\"4.2\" y=\"4.2\" width=\"15.6\" height=\"15.6\" rx=\"3\" stroke-dasharray=\"2.6 2.6\"/><path d=\"M12 16.4V9.4M9.4 12 12 9.4l2.6 2.6\"/>",
        "dir": "a-20",
        "path": "demos/a-20"
      },
      {
        "no": "21",
        "group": "a",
        "title": "翻面开关",
        "desc": [
          "滑块挤压后滑过",
          "底色与描边互换"
        ],
        "states": [
          "关",
          "开"
        ],
        "act": "第三幕 · 光",
        "ghost": "开",
        "icon": "<rect x=\"3.6\" y=\"9\" width=\"16.8\" height=\"6.8\" rx=\"3.4\"/><circle cx=\"8\" cy=\"12.4\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/>",
        "dir": "a-21",
        "path": "demos/a-21"
      },
      {
        "no": "22",
        "group": "a",
        "title": "同步",
        "desc": [
          "双向箭头旋两圈",
          "完成后文案换色"
        ],
        "states": [
          "待同步",
          "已同步"
        ],
        "act": "第三幕 · 光",
        "ghost": "同",
        "icon": "<path d=\"M19 12a7 7 0 0 1-11.6 5.2\"/><path d=\"M5 12a7 7 0 0 1 11.6-5.2\"/><path d=\"M17.4 4.2v2.9h-2.9M6.6 19.8v-2.9h2.9\"/>",
        "dir": "a-22",
        "path": "demos/a-22"
      },
      {
        "no": "23",
        "group": "a",
        "title": "签名板",
        "desc": [
          "笔迹按路径逐段画出",
          "落笔点淡出收尾"
        ],
        "states": [
          "空白",
          "已签名"
        ],
        "act": "第三幕 · 光",
        "ghost": "签",
        "icon": "<path d=\"M4 15.6c1.9-4.2 3.6 1.4 5.2-2.4s2.6.8 3.6-2 2.8 2.4 4.2.4 2.2.6 3 0\"/>",
        "dir": "a-23",
        "path": "demos/a-23"
      },
      {
        "no": "24",
        "group": "a",
        "title": "图片渐显",
        "desc": [
          "模糊层退去并定焦",
          "高光斜扫一遍"
        ],
        "states": [
          "模糊占位",
          "已加载"
        ],
        "act": "第三幕 · 光",
        "ghost": "显",
        "icon": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"14\" rx=\"2\" opacity=\".4\"/><circle cx=\"9.4\" cy=\"10\" r=\"2.6\" opacity=\".6\"/><path d=\"M4.6 18 10 12.6l3.6 3.6 2.4-2.2 3.4 3.2\" opacity=\".7\"/>",
        "dir": "a-24",
        "path": "demos/a-24"
      },
      {
        "no": "25",
        "group": "a",
        "title": "警示",
        "desc": [
          "三角抖动三次衰减",
          "外环闪一次红光"
        ],
        "states": [
          "常态",
          "触发"
        ],
        "act": "第三幕 · 光",
        "ghost": "警",
        "icon": "<path d=\"M12 4.2 20.4 19H3.6L12 4.2Z\"/><path d=\"M12 10v3.8M12 16.4v.6\"/>",
        "dir": "a-25",
        "path": "demos/a-25"
      },
      {
        "no": "26",
        "group": "a",
        "title": "全屏切换",
        "desc": [
          "四角向外撑开",
          "画面随之放大一格"
        ],
        "states": [
          "窗口",
          "全屏"
        ],
        "act": "第三幕 · 光",
        "ghost": "全",
        "icon": "<path d=\"M9 4.4H4.4V9M15 4.4h4.6V9M9 19.6H4.4V15M15 19.6h4.6V15\"/>",
        "dir": "a-26",
        "path": "demos/a-26"
      },
      {
        "no": "27",
        "group": "a",
        "title": "满意度",
        "desc": [
          "嘴角张开成大笑",
          "眼睛压成两道弧"
        ],
        "states": [
          "一般",
          "满意"
        ],
        "act": "第三幕 · 光",
        "ghost": "满",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"7.8\"/><path d=\"M9.4 10.4v.9M14.6 10.4v.9\"/><path d=\"M9.2 14a3.4 3.4 0 0 0 5.6 0\"/>",
        "dir": "a-27",
        "path": "demos/a-27"
      },
      {
        "no": "28",
        "group": "a",
        "title": "新消息提示",
        "desc": [
          "卡片向上顶出一层",
          "角标计数逐条递减"
        ],
        "states": [
          "3 条",
          "1 条"
        ],
        "act": "第三幕 · 光",
        "ghost": "消",
        "icon": "<rect x=\"4\" y=\"4.4\" width=\"12.6\" height=\"6.4\" rx=\"1.6\"/><rect x=\"4\" y=\"13.2\" width=\"9.4\" height=\"6.4\" rx=\"1.6\" opacity=\".55\"/><circle cx=\"17.6\" cy=\"16.4\" r=\"3.2\" fill=\"currentColor\" stroke=\"none\"/>",
        "dir": "a-28",
        "path": "demos/a-28"
      },
      {
        "no": "29",
        "group": "a",
        "title": "线性加载",
        "desc": [
          "进度条匀速填满",
          "百分数同步跳数"
        ],
        "states": [
          "0%",
          "100%"
        ],
        "act": "第三幕 · 光",
        "ghost": "进",
        "icon": "<path d=\"M3.6 8.8h16.8\" opacity=\".28\"/><path d=\"M3.6 8.8h9.4\"/><path d=\"M3.6 14.4h16.8\" opacity=\".16\"/>",
        "dir": "a-29",
        "path": "demos/a-29"
      },
      {
        "no": "30",
        "group": "a",
        "title": "置顶",
        "desc": [
          "末行整块抬起",
          "其余行顺势让位"
        ],
        "states": [
          "原顺序",
          "已置顶"
        ],
        "act": "第三幕 · 光",
        "ghost": "置",
        "icon": "<path d=\"M4 6.4h16M4 10.4h16M4 14.4h16\" opacity=\".8\"/><path d=\"M15.4 19.4V15M13.6 16.8 15.4 15l1.8 1.8\"/>",
        "dir": "a-30",
        "path": "demos/a-30"
      },
      {
        "no": "31",
        "group": "a",
        "title": "亮度",
        "desc": [
          "滑块随点击落位",
          "光晕强度同步变化"
        ],
        "states": [
          "30%",
          "70%"
        ],
        "act": "第三幕 · 光",
        "ghost": "亮",
        "icon": "<circle cx=\"12\" cy=\"11\" r=\"3\"/><path d=\"M12 4v1.6M12 16.4V18M5 11H3.4M20.6 11H19M7.2 6.2 6 5M18 17 16.8 15.8M16.8 6.2 18 5M6 17l1.2-1.2\" opacity=\".55\"/>",
        "dir": "a-31",
        "path": "demos/a-31"
      },
      {
        "no": "32",
        "group": "a",
        "title": "侧栏收起",
        "desc": [
          "侧栏宽度弹性收窄",
          "箭头翻转指向"
        ],
        "states": [
          "展开",
          "收起"
        ],
        "act": "第三幕 · 光",
        "ghost": "收",
        "icon": "<rect x=\"3.6\" y=\"4.4\" width=\"16.8\" height=\"15.2\" rx=\"2\"/><path d=\"M9.4 4.6v14.8\" opacity=\".45\"/><path d=\"M15 12h-3.4M13 10l-2 2 2 2\" opacity=\".8\"/>",
        "dir": "a-32",
        "path": "demos/a-32"
      },
      {
        "no": "33",
        "group": "a",
        "title": "下一首",
        "desc": [
          "封面转一整圈",
          "曲名上滑换新"
        ],
        "states": [
          "播放中",
          "已切换"
        ],
        "act": "第三幕 · 光",
        "ghost": "首",
        "icon": "<rect x=\"5.4\" y=\"5.4\" width=\"13.2\" height=\"13.2\" rx=\"2.6\"/><path d=\"M10.4 9.6v4.8l4-2.4-4-2.4Z\" fill=\"currentColor\" stroke=\"none\"/>",
        "dir": "a-33",
        "path": "demos/a-33"
      },
      {
        "no": "34",
        "group": "a",
        "title": "拖动排序",
        "desc": [
          "行抬起并带投影",
          "越过一行后落位"
        ],
        "states": [
          "原顺序",
          "已重排"
        ],
        "act": "第三幕 · 光",
        "ghost": "序",
        "icon": "<circle cx=\"6\" cy=\"7.6\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"6\" cy=\"12\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"6\" cy=\"16.4\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M9 7.6h10M9 12h8M9 16.4h10\"/>",
        "dir": "a-34",
        "path": "demos/a-34"
      },
      {
        "no": "35",
        "group": "a",
        "title": "定位",
        "desc": [
          "两圈波纹依次扩散",
          "中心点弹一下"
        ],
        "states": [
          "未定位",
          "已定位"
        ],
        "act": "第三幕 · 光",
        "ghost": "位",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"3.2\"/><circle cx=\"12\" cy=\"12\" r=\"7.6\" opacity=\".25\"/><path d=\"M12 2.6v2.4M12 19v2.4M2.6 12h2.4M19 12h2.4\"/>",
        "dir": "a-35",
        "path": "demos/a-35"
      },
      {
        "no": "36",
        "group": "a",
        "title": "取色器",
        "desc": [
          "色块被吸入圆环",
          "十六进制文案滑动"
        ],
        "states": [
          "未取色",
          "已取色"
        ],
        "act": "第三幕 · 光",
        "ghost": "色",
        "icon": "<circle cx=\"7.4\" cy=\"9\" r=\"2.6\"/><circle cx=\"12\" cy=\"9\" r=\"2.6\" opacity=\".6\"/><circle cx=\"16.6\" cy=\"9\" r=\"2.6\" opacity=\".35\"/><rect x=\"7.6\" y=\"14\" width=\"8.8\" height=\"6.4\" rx=\"1.6\" fill=\"currentColor\" stroke=\"none\" opacity=\".28\"/>",
        "dir": "a-36",
        "path": "demos/a-36"
      }
    ]
  },
  {
    "id": "b",
    "name": "材质手感",
    "demos": [
      {
        "no": "01",
        "group": "b",
        "title": "融合水滴",
        "desc": [
          "两团液体靠近后表面张力接管",
          "接触面被抹平为一颗水珠"
        ],
        "states": [
          "分离",
          "融合"
        ],
        "act": "第二幕 · 质",
        "ghost": "滴",
        "icon": "<circle cx=\"9\" cy=\"10\" r=\"4.6\"/><circle cx=\"16.2\" cy=\"15\" r=\"3.4\"/>",
        "dir": "b-01",
        "path": "demos/b-01"
      },
      {
        "no": "02",
        "group": "b",
        "title": "橡皮搜索框",
        "desc": [
          "聚焦时轨道被两侧拉开",
          "下划线随之弹性延展"
        ],
        "states": [
          "收起",
          "展开"
        ],
        "act": "第二幕 · 质",
        "ghost": "索",
        "icon": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"8\" rx=\"4\"/><circle cx=\"7.4\" cy=\"12\" r=\"1.5\"/>",
        "dir": "b-02",
        "path": "demos/b-02"
      },
      {
        "no": "03",
        "group": "b",
        "title": "翘板开关",
        "desc": [
          "两档面板随按压方向翘起",
          "亮面与暗面互换重心"
        ],
        "states": [
          "Ⅰ 档",
          "0 档"
        ],
        "act": "第二幕 · 质",
        "ghost": "翘",
        "icon": "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"3\"/><path d=\"M12 6v12M7 12h2M15 12h2\"/>",
        "dir": "b-03",
        "path": "demos/b-03"
      },
      {
        "no": "04",
        "group": "b",
        "title": "数据标签页",
        "desc": [
          "切换周期时柱体重新生长",
          "每根柱子按序错峰归位"
        ],
        "states": [
          "日",
          "周",
          "月",
          "年"
        ],
        "act": "第二幕 · 质",
        "ghost": "数",
        "icon": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"5\" rx=\"1.6\"/><path d=\"M7 13v6M12 11v8M17 9v10\"/>",
        "dir": "b-04",
        "path": "demos/b-04"
      },
      {
        "no": "05",
        "group": "b",
        "title": "潮汐进度",
        "desc": [
          "液面沿圆形内壁缓慢抬升",
          "数字在明暗交界处自动反色"
        ],
        "states": [
          "退潮",
          "涨潮"
        ],
        "act": "第二幕 · 质",
        "ghost": "潮",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"8.6\"/><path d=\"M4 15c3-2 5 2 8 0s5 2 8 0\"/>",
        "dir": "b-05",
        "path": "demos/b-05"
      },
      {
        "no": "06",
        "group": "b",
        "title": "滑动确认",
        "desc": [
          "滑块沿轨道单向推进",
          "到位后文案被对勾接管"
        ],
        "states": [
          "待滑动",
          "已确认"
        ],
        "act": "第二幕 · 质",
        "ghost": "滑",
        "icon": "<rect x=\"2.5\" y=\"8\" width=\"19\" height=\"8\" rx=\"4\"/><circle cx=\"7\" cy=\"12\" r=\"2.6\"/>",
        "dir": "b-06",
        "path": "demos/b-06"
      },
      {
        "no": "07",
        "group": "b",
        "title": "圆点公转",
        "desc": [
          "卫星点沿轨道加速两周",
          "离心光晕在末端收束"
        ],
        "states": [
          "停泊",
          "公转"
        ],
        "act": "第二幕 · 质",
        "ghost": "转",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"4\" r=\"1.9\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "b-07",
        "path": "demos/b-07"
      },
      {
        "no": "08",
        "group": "b",
        "title": "方块缩放",
        "desc": [
          "四格依次收缩再弹回",
          "节奏沿对角方向传递"
        ],
        "states": [
          "静止",
          "呼吸"
        ],
        "act": "第二幕 · 质",
        "ghost": "方",
        "icon": "<rect x=\"4\" y=\"4\" width=\"6.6\" height=\"6.6\" rx=\"1.6\" style=\"fill:currentColor;stroke:none\"/><rect x=\"13.4\" y=\"4\" width=\"6.6\" height=\"6.6\" rx=\"1.6\" style=\"fill:currentColor;stroke:none\"/><rect x=\"4\" y=\"13.4\" width=\"6.6\" height=\"6.6\" rx=\"1.6\" style=\"fill:currentColor;stroke:none\"/><rect x=\"13.4\" y=\"13.4\" width=\"6.6\" height=\"6.6\" rx=\"1.6\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "b-08",
        "path": "demos/b-08"
      },
      {
        "no": "09",
        "group": "b",
        "title": "蠕虫指示点",
        "desc": [
          "指示器伸长后爬向下一格",
          "尾部滞后于头部收拢"
        ],
        "states": [
          "第 1 点",
          "第 2 点"
        ],
        "act": "第二幕 · 质",
        "ghost": "点",
        "icon": "<circle cx=\"5\" cy=\"12\" r=\"1.7\"/><circle cx=\"10\" cy=\"12\" r=\"1.5\"/><ellipse cx=\"16.4\" cy=\"12\" rx=\"3.6\" ry=\"2.2\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "b-09",
        "path": "demos/b-09"
      },
      {
        "no": "10",
        "group": "b",
        "title": "抛硬币",
        "desc": [
          "硬币沿纵轴翻转三周",
          "落地后回弹并锁定结果"
        ],
        "states": [
          "正面",
          "反面"
        ],
        "act": "第二幕 · 质",
        "ghost": "币",
        "icon": "<ellipse cx=\"12\" cy=\"12\" rx=\"5\" ry=\"8\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "b-10",
        "path": "demos/b-10"
      },
      {
        "no": "11",
        "group": "b",
        "title": "半月蚀",
        "desc": [
          "暗面沿弦线推进遮蔽月面",
          "残余光弧缩至一条细线"
        ],
        "states": [
          "满月",
          "月蚀"
        ],
        "act": "第二幕 · 质",
        "ghost": "蚀",
        "icon": "<path d=\"M4 17.4A9 9 0 0 1 19.8 11\"/>",
        "dir": "b-11",
        "path": "demos/b-11"
      },
      {
        "no": "12",
        "group": "b",
        "title": "待办清单",
        "desc": [
          "勾选按顺序落位",
          "完成项渐隐并划去"
        ],
        "states": [
          "待处理",
          "已完成"
        ],
        "act": "第二幕 · 质",
        "ghost": "办",
        "icon": "<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"15\" rx=\"2\"/><path d=\"M6 9.2h1.6M10.4 9.2h7M6 12.6h1.6M10.4 12.6h7M6 16h1.6M10.4 16h7\"/>",
        "dir": "b-12",
        "path": "demos/b-12"
      },
      {
        "no": "13",
        "group": "b",
        "title": "磁力点阵",
        "desc": [
          "点击处向外产生磁力波",
          "点阵按距离依次被吸亮"
        ],
        "states": [
          "静止",
          "激磁"
        ],
        "act": "第二幕 · 质",
        "ghost": "磁",
        "icon": "<circle cx=\"4\" cy=\"6\" r=\"1\"/><circle cx=\"9\" cy=\"6\" r=\"1\"/><circle cx=\"14\" cy=\"6\" r=\"1\"/><circle cx=\"19\" cy=\"6\" r=\"1\"/><circle cx=\"4\" cy=\"11\" r=\"1\"/><circle cx=\"9\" cy=\"11\" r=\"1\"/><circle cx=\"14\" cy=\"11\" r=\"1\"/><circle cx=\"19\" cy=\"11\" r=\"1\"/><circle cx=\"4\" cy=\"16\" r=\"1\"/><circle cx=\"9\" cy=\"16\" r=\"1\"/><circle cx=\"14\" cy=\"16\" r=\"1\"/><circle cx=\"19\" cy=\"16\" r=\"1\"/>",
        "dir": "b-13",
        "path": "demos/b-13"
      },
      {
        "no": "14",
        "group": "b",
        "title": "下载进度环",
        "desc": [
          "弧长沿顺时针匀速生长",
          "百分比与弧端同步跳动"
        ],
        "states": [
          "待下载",
          "已完成"
        ],
        "act": "第二幕 · 质",
        "ghost": "载",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"8.2\"/><path d=\"M12 7.4v6.6M9.4 11.8 12 14.4l2.6-2.6\"/>",
        "dir": "b-14",
        "path": "demos/b-14"
      },
      {
        "no": "15",
        "group": "b",
        "title": "挤压播放",
        "desc": [
          "按下时方块被压扁变形",
          "暂停符随即融化为播放三角"
        ],
        "states": [
          "暂停",
          "播放"
        ],
        "act": "第二幕 · 质",
        "ghost": "挤",
        "icon": "<rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"4\"/><path d=\"M10 9.4v5.2M14 9.4v5.2\"/>",
        "dir": "b-15",
        "path": "demos/b-15"
      },
      {
        "no": "16",
        "group": "b",
        "title": "涟漪面板",
        "desc": [
          "三圈同心涟漪错峰外扩",
          "边缘随扩散逐步透明"
        ],
        "states": [
          "静置",
          "点击"
        ],
        "act": "第二幕 · 质",
        "ghost": "涟",
        "icon": "<rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"2.5\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/>",
        "dir": "b-16",
        "path": "demos/b-16"
      },
      {
        "no": "17",
        "group": "b",
        "title": "书签收藏",
        "desc": [
          "书签由描边填为实心",
          "面板随之抬起并加深投影"
        ],
        "states": [
          "未收藏",
          "已收藏"
        ],
        "act": "第二幕 · 质",
        "ghost": "签",
        "icon": "<rect x=\"4\" y=\"3.5\" width=\"16\" height=\"17\" rx=\"3\"/><path d=\"M9.4 8h5.2v8l-2.6-2.1-2.6 2.1z\"/>",
        "dir": "b-17",
        "path": "demos/b-17"
      },
      {
        "no": "18",
        "group": "b",
        "title": "拉伸开关",
        "desc": [
          "轨道先被拉长再释放",
          "旋钮借惯量滑向另一端"
        ],
        "states": [
          "开启",
          "关闭"
        ],
        "act": "第二幕 · 质",
        "ghost": "拉",
        "icon": "<rect x=\"2\" y=\"8\" width=\"20\" height=\"8\" rx=\"4\"/><circle cx=\"17\" cy=\"12\" r=\"2.6\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "b-18",
        "path": "demos/b-18"
      },
      {
        "no": "19",
        "group": "b",
        "title": "弹性琴弦",
        "desc": [
          "拨动后弦体按衰减振幅回摆",
          "两端固定点保持不动"
        ],
        "states": [
          "静止",
          "拨弦"
        ],
        "act": "第二幕 · 质",
        "ghost": "弦",
        "icon": "<circle cx=\"3\" cy=\"12\" r=\"1.2\"/><circle cx=\"21\" cy=\"12\" r=\"1.2\"/><path d=\"M3 12c4 5.4 14 5.4 18 0\"/>",
        "dir": "b-19",
        "path": "demos/b-19"
      },
      {
        "no": "20",
        "group": "b",
        "title": "卵石评分",
        "desc": [
          "选中颗数依次弹起",
          "未选卵石退回暗面"
        ],
        "states": [
          "5 / 5",
          "3 / 5"
        ],
        "act": "第二幕 · 质",
        "ghost": "石",
        "icon": "<ellipse cx=\"5\" cy=\"12\" rx=\"2.6\" ry=\"3.4\"/><ellipse cx=\"10\" cy=\"12\" rx=\"2.6\" ry=\"3.4\"/><ellipse cx=\"15\" cy=\"12\" rx=\"2.6\" ry=\"3.4\"/><ellipse cx=\"20\" cy=\"12\" rx=\"2.6\" ry=\"3.4\"/>",
        "dir": "b-20",
        "path": "demos/b-20"
      },
      {
        "no": "21",
        "group": "b",
        "title": "径向菜单",
        "desc": [
          "中心按钮旋转四十五度",
          "四项工具沿四个方向弹出"
        ],
        "states": [
          "收起",
          "展开"
        ],
        "act": "第二幕 · 质",
        "ghost": "径",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"8.6\"/><path d=\"M12 8.4v7.2M8.4 12h7.2\"/>",
        "dir": "b-21",
        "path": "demos/b-21"
      },
      {
        "no": "22",
        "group": "b",
        "title": "网格吸附",
        "desc": [
          "方块释放时被最近格点捕获",
          "落位伴随一次微弱回弹"
        ],
        "states": [
          "自由",
          "吸附"
        ],
        "act": "第二幕 · 质",
        "ghost": "吸",
        "icon": "<path d=\"M3 7h18M3 12h18M3 17h18M7 3v18M12 3v18M17 3v18\" opacity=\".4\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" rx=\"1.6\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "b-22",
        "path": "demos/b-22"
      },
      {
        "no": "23",
        "group": "b",
        "title": "波形拖动",
        "desc": [
          "播放头扫过波形并点亮邻近柱体",
          "时间码随扫过位置递增"
        ],
        "states": [
          "暂停",
          "播放"
        ],
        "act": "第二幕 · 质",
        "ghost": "波",
        "icon": "<circle cx=\"4\" cy=\"12\" r=\"1.9\"/><path d=\"M8 9v6M10.6 6v12M13.2 8v8M15.8 5v14M18.4 9v6M21 11v2\"/>",
        "dir": "b-23",
        "path": "demos/b-23"
      },
      {
        "no": "24",
        "group": "b",
        "title": "景深堆叠",
        "desc": [
          "前景卡片旋转退入后景",
          "失焦层级随位置逐级加深"
        ],
        "states": [
          "第 1 层",
          "第 2 层"
        ],
        "act": "第二幕 · 质",
        "ghost": "深",
        "icon": "<rect x=\"7\" y=\"4\" width=\"13\" height=\"10\" rx=\"2\"/><rect x=\"3\" y=\"9\" width=\"13\" height=\"10\" rx=\"2\" opacity=\".55\"/>",
        "dir": "b-24",
        "path": "demos/b-24"
      },
      {
        "no": "25",
        "group": "b",
        "title": "粘滞标签栏",
        "desc": [
          "选中胶囊带着粘性滑过",
          "图标在明暗底上自动反色"
        ],
        "states": [
          "首页",
          "搜索"
        ],
        "act": "第二幕 · 质",
        "ghost": "粘",
        "icon": "<rect x=\"2\" y=\"7\" width=\"20\" height=\"10\" rx=\"5\"/><circle cx=\"7\" cy=\"12\" r=\"1.9\" style=\"fill:currentColor;stroke:none\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/><circle cx=\"17\" cy=\"12\" r=\"1.4\"/>",
        "dir": "b-25",
        "path": "demos/b-25"
      },
      {
        "no": "26",
        "group": "b",
        "title": "多米诺",
        "desc": [
          "首块倾倒后逐块接力",
          "每块延迟 60ms 传递倒下"
        ],
        "states": [
          "站立",
          "倾倒"
        ],
        "act": "第二幕 · 质",
        "ghost": "诺",
        "icon": "<path d=\"M4.6 19 8 5M9.4 19l2-14M13.6 19V5M16.4 19V5M19.2 19V5\"/>",
        "dir": "b-26",
        "path": "demos/b-26"
      },
      {
        "no": "27",
        "group": "b",
        "title": "果冻按钮",
        "desc": [
          "按压瞬间横向胀开纵向压扁",
          "回弹时轮廓来回摆动"
        ],
        "states": [
          "静止",
          "按压"
        ],
        "act": "第二幕 · 质",
        "ghost": "冻",
        "icon": "<rect x=\"5\" y=\"7\" width=\"14\" height=\"11\" rx=\"5\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "b-27",
        "path": "demos/b-27"
      },
      {
        "no": "28",
        "group": "b",
        "title": "条形渐隐",
        "desc": [
          "三根条体依次退到暗处",
          "复现时按反向顺序点亮"
        ],
        "states": [
          "显现",
          "隐去"
        ],
        "act": "第二幕 · 质",
        "ghost": "隐",
        "icon": "<rect x=\"5\" y=\"4\" width=\"3.4\" height=\"16\" rx=\"1.7\" style=\"fill:currentColor;stroke:none\"/><rect x=\"10.3\" y=\"4\" width=\"3.4\" height=\"16\" rx=\"1.7\" style=\"fill:currentColor;stroke:none\" opacity=\".65\"/><rect x=\"15.6\" y=\"4\" width=\"3.4\" height=\"16\" rx=\"1.7\" style=\"fill:currentColor;stroke:none\" opacity=\".35\"/>",
        "dir": "b-28",
        "path": "demos/b-28"
      },
      {
        "no": "29",
        "group": "b",
        "title": "菜单变形",
        "desc": [
          "上下两条线相向旋转成叉",
          "中线同时收束消失"
        ],
        "states": [
          "菜单",
          "关闭"
        ],
        "act": "第二幕 · 质",
        "ghost": "单",
        "icon": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"5\"/><path d=\"M7.4 9.4h9.2M7.4 12.4h9.2M7.4 15.4h9.2\"/>",
        "dir": "b-29",
        "path": "demos/b-29"
      },
      {
        "no": "30",
        "group": "b",
        "title": "花开开关",
        "desc": [
          "花瓣同时外旋并轻微放大",
          "花芯由灰转黑表示接通"
        ],
        "states": [
          "闭合",
          "开启"
        ],
        "act": "第二幕 · 质",
        "ghost": "花",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"2.2\"/><path d=\"M12 4v3.4M12 16.6V20M4 12h3.4M16.6 12H20M6.3 6.3l2.4 2.4M15.3 15.3l2.4 2.4M17.7 6.3l-2.4 2.4M8.7 15.3l-2.4 2.4\"/>",
        "dir": "b-30",
        "path": "demos/b-30"
      },
      {
        "no": "31",
        "group": "b",
        "title": "铃铛通知",
        "desc": [
          "铃身按阻尼摆动三拍",
          "角标缩放归零并提示已开启"
        ],
        "states": [
          "未开启",
          "已开启"
        ],
        "act": "第二幕 · 质",
        "ghost": "铃",
        "icon": "<path d=\"M6 16.4V11a6 6 0 0 1 12 0v5.4l1.6 2H4.4z\"/><path d=\"M10 19.6a2 2 0 0 0 4 0\"/><circle cx=\"18.6\" cy=\"5.2\" r=\"2.2\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "b-31",
        "path": "demos/b-31"
      },
      {
        "no": "32",
        "group": "b",
        "title": "档位旋钮",
        "desc": [
          "指针以 36 度为步进跳格",
          "到位时有轻微阻尼停顿"
        ],
        "states": [
          "8 档",
          "9 档"
        ],
        "act": "第二幕 · 质",
        "ghost": "档",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"8.4\"/><path d=\"M12 7.2v2.4\"/><path d=\"M6.2 8.4l1.6 1.6M17.8 8.4l-1.6 1.6\"/>",
        "dir": "b-32",
        "path": "demos/b-32"
      },
      {
        "no": "33",
        "group": "b",
        "title": "墨水开关",
        "desc": [
          "一滴墨水从旋钮处渗出",
          "沿轨道毛细扩散并填满"
        ],
        "states": [
          "未填充",
          "已填充"
        ],
        "act": "第二幕 · 质",
        "ghost": "墨",
        "icon": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"8\" rx=\"4\"/><circle cx=\"7\" cy=\"12\" r=\"2.4\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "b-33",
        "path": "demos/b-33"
      },
      {
        "no": "34",
        "group": "b",
        "title": "滚轮计数器",
        "desc": [
          "数字沿纵向滚轮替换",
          "加减方向决定滚动朝向"
        ],
        "states": [
          "53",
          "54"
        ],
        "act": "第二幕 · 质",
        "ghost": "数",
        "icon": "<rect x=\"2\" y=\"8\" width=\"20\" height=\"9\" rx=\"4.5\"/><path d=\"M8 10.6v3.8M16 10.6v3.8\"/><path d=\"M5 12.5h.01M19 12.5h.01\"/>",
        "dir": "b-34",
        "path": "demos/b-34"
      },
      {
        "no": "35",
        "group": "b",
        "title": "卡片扇形",
        "desc": [
          "三张卡片以底边为轴展开",
          "收起时按层叠顺序靠拢"
        ],
        "states": [
          "收拢",
          "展开"
        ],
        "act": "第二幕 · 质",
        "ghost": "扇",
        "icon": "<rect x=\"8.4\" y=\"4\" width=\"7.2\" height=\"16\" rx=\"2\"/><path d=\"M5 6.4 3.4 17.8M19 6.4l1.6 11.4\"/>",
        "dir": "b-35",
        "path": "demos/b-35"
      },
      {
        "no": "36",
        "group": "b",
        "title": "纸飞机",
        "desc": [
          "纸飞机沿上扬弧线飞出",
          "发送态被对勾与回执接管"
        ],
        "states": [
          "待发送",
          "已发送"
        ],
        "act": "第二幕 · 质",
        "ghost": "飞",
        "icon": "<path d=\"M3 12.2 20.6 5l-4 14.6-4.6-4.4-3.2 3.2-.5-5.8z\"/>",
        "dir": "b-36",
        "path": "demos/b-36"
      }
    ]
  },
  {
    "id": "c",
    "name": "系统控件",
    "demos": [
      {
        "no": "01",
        "group": "c",
        "title": "轨道圆点",
        "desc": [
          "卫星点沿同心轨道滑行",
          "中心核在公转中收放一次"
        ],
        "states": [
          "静止",
          "公转"
        ],
        "act": "第三幕 · 系统",
        "ghost": "轨",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"2\"/><circle cx=\"6.6\" cy=\"8.2\" r=\"1.3\"/><circle cx=\"17\" cy=\"9.6\" r=\".9\"/><circle cx=\"12\" cy=\"12\" r=\"8.6\" style=\"opacity:.4\"/>",
        "dir": "c-01",
        "path": "demos/c-01"
      },
      {
        "no": "02",
        "group": "c",
        "title": "爱心迸发",
        "desc": [
          "轻点后心形由描边填为实心",
          "八方向碎点在 240ms 内迸开"
        ],
        "states": [
          "未收藏",
          "已收藏"
        ],
        "act": "第三幕 · 系统",
        "ghost": "爱",
        "icon": "<path d=\"M12 20.3C6.5 16.7 3.2 13.7 3.2 10 3.2 7.3 5.4 5.2 8 5.2c1.7 0 3.1.8 4 2.2.9-1.4 2.3-2.2 4-2.2 2.6 0 4.8 2.1 4.8 4.8 0 3.7-3.3 6.7-8.8 10.3z\"/>",
        "dir": "c-02",
        "path": "demos/c-02"
      },
      {
        "no": "03",
        "group": "c",
        "title": "形状变换",
        "desc": [
          "圆角半径与旋转同步变化",
          "方、圆、菱形三态连续过渡"
        ],
        "states": [
          "方形",
          "圆形"
        ],
        "act": "第三幕 · 系统",
        "ghost": "形",
        "icon": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"5.2\"/>",
        "dir": "c-03",
        "path": "demos/c-03"
      },
      {
        "no": "04",
        "group": "c",
        "title": "正在输入",
        "desc": [
          "左侧气泡三点持续跳动",
          "点击后右侧回复气泡弹出"
        ],
        "states": [
          "输入中",
          "已回复"
        ],
        "act": "第三幕 · 系统",
        "ghost": "输",
        "icon": "<path d=\"M3.4 6.4h10.2v7.4H6.6L3.4 16z\"/><path d=\"M13.8 9.6h6.8v6.2h-3.2l-1.6 2v-2h-2z\" style=\"opacity:.6\"/>",
        "dir": "c-04",
        "path": "demos/c-04"
      },
      {
        "no": "05",
        "group": "c",
        "title": "分段圆环",
        "desc": [
          "刻度环按 24 段等分排布",
          "进度弧推进时读数字同步跳动"
        ],
        "states": [
          "8%",
          "68%"
        ],
        "act": "第三幕 · 系统",
        "ghost": "段",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"8.4\" stroke-dasharray=\"1.6 3.2\"/><path d=\"M12 6.2V12l3.4 2.2\"/>",
        "dir": "c-05",
        "path": "demos/c-05"
      },
      {
        "no": "06",
        "group": "c",
        "title": "沙漏",
        "desc": [
          "上腔砂量匀速泻到 8%",
          "落砂结束后下腔积满"
        ],
        "states": [
          "计时中",
          "已流尽"
        ],
        "act": "第三幕 · 系统",
        "ghost": "沙",
        "icon": "<path d=\"M6 3.6h12L12 12l6 8.4H6L12 12z\"/>",
        "dir": "c-06",
        "path": "demos/c-06"
      },
      {
        "no": "07",
        "group": "c",
        "title": "倾斜滑块",
        "desc": [
          "轨道带 9 度倾角，气泡跟随旋钮",
          "旋钮推到满格时读数刷新"
        ],
        "states": [
          "50",
          "100"
        ],
        "act": "第三幕 · 系统",
        "ghost": "斜",
        "icon": "<path d=\"M3.6 16.4 20.4 7.6\"/><circle cx=\"11\" cy=\"13\" r=\"2.6\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "c-07",
        "path": "demos/c-07"
      },
      {
        "no": "08",
        "group": "c",
        "title": "通知堆叠",
        "desc": [
          "顶层卡片上移后离场",
          "下层两张依次顶到前排"
        ],
        "states": [
          "3 条待读",
          "2 条待读"
        ],
        "act": "第三幕 · 系统",
        "ghost": "叠",
        "icon": "<rect x=\"3\" y=\"6\" width=\"15\" height=\"9\" rx=\"2.4\"/><rect x=\"7\" y=\"10.5\" width=\"14\" height=\"9\" rx=\"2.4\" style=\"opacity:.55\"/>",
        "dir": "c-08",
        "path": "demos/c-08"
      },
      {
        "no": "09",
        "group": "c",
        "title": "密码输入",
        "desc": [
          "四格密码位按 120ms 依次点亮",
          "填满后提示语切换为已输入"
        ],
        "states": [
          "待输入",
          "已输入"
        ],
        "act": "第三幕 · 系统",
        "ghost": "码",
        "icon": "<circle cx=\"6.4\" cy=\"12\" r=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><circle cx=\"17.6\" cy=\"12\" r=\"2\"/><path d=\"M3 7h18\" style=\"opacity:.3\"/>",
        "dir": "c-09",
        "path": "demos/c-09"
      },
      {
        "no": "10",
        "group": "c",
        "title": "折叠面板",
        "desc": [
          "三条子项同时收拢至零高",
          "箭头顺带翻转 180 度"
        ],
        "states": [
          "展开",
          "收起"
        ],
        "act": "第三幕 · 系统",
        "ghost": "折",
        "icon": "<rect x=\"3.4\" y=\"4.6\" width=\"17.2\" height=\"5\" rx=\"1.6\"/><path d=\"M3.4 14h17.2M3.4 19h12\"/>",
        "dir": "c-10",
        "path": "demos/c-10"
      },
      {
        "no": "11",
        "group": "c",
        "title": "加入购物车",
        "desc": [
          "缩略图沿对角线飞入袋口",
          "角标数字随点击累加"
        ],
        "states": [
          "1 件",
          "2 件"
        ],
        "act": "第三幕 · 系统",
        "ghost": "車",
        "icon": "<path d=\"M5.6 8h12.8l-1.2 12H6.8z\"/><path d=\"M9 8V6.4a3 3 0 0 1 6 0V8\"/>",
        "dir": "c-11",
        "path": "demos/c-11"
      },
      {
        "no": "12",
        "group": "c",
        "title": "骨架加载",
        "desc": [
          "高光沿骨架块横向扫过",
          "数据到位后蒙层褪去露出内容"
        ],
        "states": [
          "加载中",
          "已就绪"
        ],
        "act": "第三幕 · 系统",
        "ghost": "架",
        "icon": "<rect x=\"3.4\" y=\"5\" width=\"17.2\" height=\"14\" rx=\"2.6\"/><path d=\"M6.4 9.6h6M6.4 13h10\" style=\"opacity:.5\"/>",
        "dir": "c-12",
        "path": "demos/c-12"
      },
      {
        "no": "13",
        "group": "c",
        "title": "下划线标签",
        "desc": [
          "指示线按实测宽度滑到当前项",
          "三档循环切换，字色同步转白"
        ],
        "states": [
          "首页",
          "发现",
          "收藏"
        ],
        "act": "第三幕 · 系统",
        "ghost": "签",
        "icon": "<path d=\"M3.6 6.4h16.8\"/><path d=\"M6.6 12.4h10.8\"/><path d=\"M6.6 18h7.2\"/>",
        "dir": "c-13",
        "path": "demos/c-13"
      },
      {
        "no": "14",
        "group": "c",
        "title": "电池充电",
        "desc": [
          "电量条自左向右填充",
          "读数从 2% 爬到满格"
        ],
        "states": [
          "2%",
          "100%"
        ],
        "act": "第三幕 · 系统",
        "ghost": "電",
        "icon": "<rect x=\"2.6\" y=\"7.4\" width=\"16.4\" height=\"9.2\" rx=\"2.6\"/><path d=\"M21 10.6v2.8\"/><path d=\"M11 9.6l-2.4 3.6h2.6l-.6 2.6 2.6-3.8H10.6z\" style=\"opacity:.75\"/>",
        "dir": "c-14",
        "path": "demos/c-14"
      },
      {
        "no": "15",
        "group": "c",
        "title": "信号扫描",
        "desc": [
          "三道弧线自下而上依次点亮",
          "中心点落定后提示已连接"
        ],
        "states": [
          "扫描中",
          "已连接"
        ],
        "act": "第三幕 · 系统",
        "ghost": "信",
        "icon": "<path d=\"M4.4 12.4a10.6 10.6 0 0 1 15.2 0\"/><path d=\"M7.2 15.4a6.6 6.6 0 0 1 9.6 0\"/><circle cx=\"12\" cy=\"18.4\" r=\"1.5\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "c-15",
        "path": "demos/c-15"
      },
      {
        "no": "16",
        "group": "c",
        "title": "均衡器",
        "desc": [
          "九根条体按不同周期上下起伏",
          "停拍时回落到同一基线"
        ],
        "states": [
          "静音",
          "播放"
        ],
        "act": "第三幕 · 系统",
        "ghost": "均",
        "icon": "<path d=\"M3.6 15V9M7 18V6M10.4 15.6V8.4M13.8 19V5M17.2 14.4V9.6M20.4 17V7\"/>",
        "dir": "c-16",
        "path": "demos/c-16"
      },
      {
        "no": "17",
        "group": "c",
        "title": "时钟扫动",
        "desc": [
          "时针与分针同时交接到新时刻",
          "表盘刻度在过程中轻微发亮"
        ],
        "states": [
          "03:40",
          "10:10"
        ],
        "act": "第三幕 · 系统",
        "ghost": "時",
        "icon": "<circle cx=\"12\" cy=\"12\" r=\"8.4\"/><path d=\"M12 7.2V12l3.6 2.2\"/>",
        "dir": "c-17",
        "path": "demos/c-17"
      },
      {
        "no": "18",
        "group": "c",
        "title": "翻页日历",
        "desc": [
          "纸页沿顶边向上翻折",
          "翻面后日期进位一天"
        ],
        "states": [
          "14 日",
          "15 日"
        ],
        "act": "第三幕 · 系统",
        "ghost": "日",
        "icon": "<rect x=\"3.6\" y=\"5.4\" width=\"16.8\" height=\"14.6\" rx=\"2.4\"/><path d=\"M3.6 10h16.8M8 3.4v3M16 3.4v3\"/>",
        "dir": "c-18",
        "path": "demos/c-18"
      },
      {
        "no": "19",
        "group": "c",
        "title": "鼠标闪耀",
        "desc": [
          "星形在 72 度自转中放大",
          "六点星芒从轮廓外缘迸开"
        ],
        "states": [
          "静置",
          "点亮"
        ],
        "act": "第三幕 · 系统",
        "ghost": "星",
        "icon": "<path d=\"M12 3.4l2.5 5.6 6.1.7-4.6 4.2 1.3 6-5.3-3-5.3 3 1.3-6-4.6-4.2 6.1-.7z\"/>",
        "dir": "c-19",
        "path": "demos/c-19"
      },
      {
        "no": "20",
        "group": "c",
        "title": "日夜切换",
        "desc": [
          "旋钮以挤压形变滑到另一端",
          "轨道底色在日夜两套间过渡"
        ],
        "states": [
          "夜间",
          "日间"
        ],
        "act": "第三幕 · 系统",
        "ghost": "夜",
        "icon": "<rect x=\"2.6\" y=\"8\" width=\"18.8\" height=\"8\" rx=\"4\"/><circle cx=\"8\" cy=\"12\" r=\"2.6\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "c-20",
        "path": "demos/c-20"
      },
      {
        "no": "21",
        "group": "c",
        "title": "挂锁解锁",
        "desc": [
          "锁梁先抬升再向外旋开",
          "锁体敞开，状态改为已解锁"
        ],
        "states": [
          "已锁定",
          "已解锁"
        ],
        "act": "第三幕 · 系统",
        "ghost": "鎖",
        "icon": "<rect x=\"5\" y=\"10.6\" width=\"14\" height=\"9.4\" rx=\"2.4\"/><path d=\"M8.4 10.6V8a3.6 3.6 0 0 1 7.2 0v2.6\"/>",
        "dir": "c-21",
        "path": "demos/c-21"
      },
      {
        "no": "22",
        "group": "c",
        "title": "密码可见",
        "desc": [
          "掩码逐位替换为明文字符",
          "眼睛图标同时睁开"
        ],
        "states": [
          "隐藏",
          "显示"
        ],
        "act": "第三幕 · 系统",
        "ghost": "見",
        "icon": "<path d=\"M2 12s3.6-5.6 10-5.6S22 12 22 12s-3.6 5.6-10 5.6S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\"/>",
        "dir": "c-22",
        "path": "demos/c-22"
      },
      {
        "no": "23",
        "group": "c",
        "title": "指纹扫描",
        "desc": [
          "扫描线自上而下掠过纹线",
          "纹线依次转白后给出通过"
        ],
        "states": [
          "待验证",
          "已通过"
        ],
        "act": "第三幕 · 系统",
        "ghost": "紋",
        "icon": "<path d=\"M12 4.4c4.2 0 7.4 3.1 7.4 7.2\"/><path d=\"M4.6 11.6c0-4.1 3.2-7.2 7.4-7.2\"/><path d=\"M7.4 12.4c0-2.6 2-4.6 4.6-4.6s4.6 2 4.6 4.6\"/><path d=\"M10 13.2c0-1.4 1-2.4 2-2.4s2 1 2 2.4\"/>",
        "dir": "c-23",
        "path": "demos/c-23"
      },
      {
        "no": "24",
        "group": "c",
        "title": "云端上传",
        "desc": [
          "进度线从左端填到满格",
          "云层随完成度轻微上浮"
        ],
        "states": [
          "5%",
          "100%"
        ],
        "act": "第三幕 · 系统",
        "ghost": "雲",
        "icon": "<path d=\"M7.4 18.4h9.6a4.4 4.4 0 0 0 .5-8.8A6 6 0 0 0 6 9.6a4.6 4.6 0 0 0 1.4 8.8z\"/><path d=\"M12 15V8.6M9.6 11l2.4-2.4L14.4 11\"/>",
        "dir": "c-24",
        "path": "demos/c-24"
      },
      {
        "no": "25",
        "group": "c",
        "title": "拖入删除",
        "desc": [
          "文件被吸入桶口后缩小消失",
          "桶盖掀起，提示已删除"
        ],
        "states": [
          "待删除",
          "已删除"
        ],
        "act": "第三幕 · 系统",
        "ghost": "刪",
        "icon": "<path d=\"M4.6 7.4h14.8M9 7.4V4.8h6v2.6\"/><path d=\"M6.4 7.4l1 13h9.2l1-13\"/>",
        "dir": "c-25",
        "path": "demos/c-25"
      },
      {
        "no": "26",
        "group": "c",
        "title": "复制完成",
        "desc": [
          "按钮先压后弹，文字换成已复制",
          "对勾沿描边画出作为回执"
        ],
        "states": [
          "复制链接",
          "已复制"
        ],
        "act": "第三幕 · 系统",
        "ghost": "製",
        "icon": "<rect x=\"7.4\" y=\"3.6\" width=\"13\" height=\"16.8\" rx=\"2.4\"/><path d=\"M4 8v9a3 3 0 0 0 3 3h.8\"/>",
        "dir": "c-26",
        "path": "demos/c-26"
      },
      {
        "no": "27",
        "group": "c",
        "title": "双弧旋转",
        "desc": [
          "内外两段弧反向自转半周",
          "中心点同步放大并留出气隙"
        ],
        "states": [
          "闭合",
          "旋转"
        ],
        "act": "第三幕 · 系统",
        "ghost": "弧",
        "icon": "<path d=\"M12 4.2a7.8 7.8 0 0 1 7.8 7.8\"/><path d=\"M12 19.8A7.8 7.8 0 0 1 4.2 12\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\" style=\"fill:currentColor;stroke:none\"/>",
        "dir": "c-27",
        "path": "demos/c-27"
      },
      {
        "no": "28",
        "group": "c",
        "title": "滚动提示",
        "desc": [
          "滚轮由中线下滑并淡出",
          "下方双箭头交替接力下探"
        ],
        "states": [
          "提示中",
          "已滚动"
        ],
        "act": "第三幕 · 系统",
        "ghost": "滚",
        "icon": "<rect x=\"8\" y=\"3.4\" width=\"8\" height=\"13\" rx=\"4\"/><path d=\"M12 6.4v2.6\"/><path d=\"M9 19.4l3 3 3-3\" style=\"opacity:.55\"/>",
        "dir": "c-28",
        "path": "demos/c-28"
      },
      {
        "no": "29",
        "group": "c",
        "title": "卡片滑动",
        "desc": [
          "顶层卡沿弧线甩出并旋转",
          "下一张放大补位成为前景"
        ],
        "states": [
          "第 1 张",
          "第 2 张"
        ],
        "act": "第三幕 · 系统",
        "ghost": "滑",
        "icon": "<rect x=\"6.4\" y=\"3.6\" width=\"11.2\" height=\"16.8\" rx=\"2.6\"/><path d=\"M3.4 7v10M20.6 7v10\" style=\"opacity:.4\"/>",
        "dir": "c-29",
        "path": "demos/c-29"
      },
      {
        "no": "30",
        "group": "c",
        "title": "步骤进度",
        "desc": [
          "节点按序转白，连接线同步跟进",
          "四步循环推进，可回退重看"
        ],
        "states": [
          "第 1 步",
          "第 2 步",
          "第 3 步",
          "第 4 步"
        ],
        "act": "第三幕 · 系统",
        "ghost": "步",
        "icon": "<circle cx=\"5.6\" cy=\"12\" r=\"2.6\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\"/><circle cx=\"18.4\" cy=\"12\" r=\"2.6\"/><path d=\"M8.2 12h1.2M14.6 12h1.2\"/>",
        "dir": "c-30",
        "path": "demos/c-30"
      },
      {
        "no": "31",
        "group": "c",
        "title": "文字解码",
        "desc": [
          "点击后字符先乱序滚动",
          "逐字锁定回「设计感」"
        ],
        "states": [
          "解码中",
          "设计感"
        ],
        "act": "第三幕 · 系统",
        "ghost": "解",
        "icon": "<path d=\"M4 6.4h16M4 12h10M4 17.6h13\"/>",
        "dir": "c-31",
        "path": "demos/c-31"
      },
      {
        "no": "32",
        "group": "c",
        "title": "语音脉冲",
        "desc": [
          "两圈声波由麦克风向外扩散",
          "下方电平时高时低跟随"
        ],
        "states": [
          "待录音",
          "录音中"
        ],
        "act": "第三幕 · 系统",
        "ghost": "音",
        "icon": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M6 11.4a6 6 0 0 0 12 0M12 17.4V21\"/>",
        "dir": "c-32",
        "path": "demos/c-32"
      },
      {
        "no": "33",
        "group": "c",
        "title": "头像堆叠",
        "desc": [
          "三个头像向两侧散开留出间距",
          "在线人数与溢出角标同步加一"
        ],
        "states": [
          "8 人",
          "9 人"
        ],
        "act": "第三幕 · 系统",
        "ghost": "像",
        "icon": "<circle cx=\"9\" cy=\"9\" r=\"3.4\"/><path d=\"M2.6 19.4c.8-3.6 3.2-5.4 6.4-5.4s5.6 1.8 6.4 5.4\"/><circle cx=\"17.4\" cy=\"10\" r=\"2.4\" style=\"opacity:.55\"/>",
        "dir": "c-33",
        "path": "demos/c-33"
      },
      {
        "no": "34",
        "group": "c",
        "title": "标签多选",
        "desc": [
          "已选项由描边转为实心填充",
          "两行标签按行互换选中态"
        ],
        "states": [
          "设计 · 动效",
          "代码 · 三维"
        ],
        "act": "第三幕 · 系统",
        "ghost": "標",
        "icon": "<rect x=\"3\" y=\"6\" width=\"8\" height=\"5.4\" rx=\"2.7\"/><rect x=\"13\" y=\"6\" width=\"8\" height=\"5.4\" rx=\"2.7\" style=\"opacity:.5\"/><rect x=\"3\" y=\"13.6\" width=\"8\" height=\"5.4\" rx=\"2.7\" style=\"opacity:.5\"/><rect x=\"13\" y=\"13.6\" width=\"8\" height=\"5.4\" rx=\"2.7\"/>",
        "dir": "c-34",
        "path": "demos/c-34"
      },
      {
        "no": "35",
        "group": "c",
        "title": "立方旋转",
        "desc": [
          "线框立方体水平与俯仰同时转",
          "六个面保持同一线宽消隐"
        ],
        "states": [
          "静止",
          "旋转"
        ],
        "act": "第三幕 · 系统",
        "ghost": "方",
        "icon": "<path d=\"M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z\"/><path d=\"M4 7.4l8 4.6 8-4.6M12 12v9.2\"/>",
        "dir": "c-35",
        "path": "demos/c-35"
      },
      {
        "no": "36",
        "group": "c",
        "title": "无限轨迹",
        "desc": [
          "亮点沿双环轨迹持续绕行",
          "交叉处收窄成一直线"
        ],
        "states": [
          "静止",
          "绕行"
        ],
        "act": "第三幕 · 系统",
        "ghost": "∞",
        "icon": "<path d=\"M8.4 8.4a3.6 3.6 0 1 0 0 7.2c2.4 0 3.6-3.6 6-3.6\"/><path d=\"M15.6 15.6a3.6 3.6 0 1 0 0-7.2c-2.4 0-3.6 3.6-6 3.6\"/>",
        "dir": "c-36",
        "path": "demos/c-36"
      }
    ]
  }
]
