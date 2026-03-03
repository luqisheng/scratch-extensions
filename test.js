(function (Scratch) {
  class Holloworld {
    // 拓展元数据
    static get EXTENSION_ID() {
      return "holloworld";
    }
    static get EXTENSION_NAME() {
      return "Holloworld";
    }
    static get EXTENSION_COLOR() {
      return "#FF6680";
    }

    constructor() {
      this.list = [];
    }

    // 定义区块信息
    getInfo() {
      return {
        id: Holloworld.EXTENSION_ID,
        name: Holloworld.EXTENSION_NAME,
        color1: Holloworld.EXTENSION_COLOR,
        blocks: [
          // 基础使用
          {
            opcode: "sayHello",
            blockType: Scratch.BlockType.REPORTER,
            text: "获取问候语 [TEMP]",
            arguments: {
              TEMP: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Holloworld",
              },
            },
          },
          // 打印一个消息
          {
            opcode: "logMessage",
            blockType: Scratch.BlockType.COMMAND,
            text: "打印 [MESSAGE]",
            arguments: {
              MESSAGE: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Hello",
              },
            },
          },
          // 添加一个text加入列表
          {
            opcode: "addText",
            blockType: Scratch.BlockType.COMMAND,
            text: "添加 [TEXT] 到列表",
            arguments: {
              TEXT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Holloworld",
              },
            },
          },
          // 动态menus
          {
            opcode: "getDynamicMenu",
            blockType: Scratch.BlockType.REPORTER,
            text: "动态MENU [DYNAMIC]",
            arguments: {
              DYNAMIC: {
                type: Scratch.ArgumentType.STRING,
                menu: "dynamicMenu",
                defaultValue: "",
              },
            },
          },
          // 静态menu
          {
            opcode: "getStaticMenu",
            blockType: Scratch.BlockType.REPORTER,
            text: "静态MENU [menu]",
            arguments: {
              menu: {
                type: Scratch.ArgumentType.STRING,
                menu: "tempMenus",
                defaultValue: "菜单项1",
              },
            },
          },
          // 显示隐藏角色
          {
            opcode: "showHide",
            blockType: Scratch.BlockType.COMMAND,
            text: "切换角色状态",
          },
        ],
        menus: {
          tempMenus: {
            acceptReporters: true,
            items: [
              "菜单项1",
              "菜单项2",
              "菜单项3",
              "菜单项4",
              "菜单项5",
              "菜单项6",
              "菜单项7",
              "菜单项8",
              "菜单项9",
              "菜单项10",
            ],
          },
          // 非沙箱环境下才可以运行
          // dynamicMenu: {
          //   acceptReporters: true,
          //   items: 'returnList',
          // },
        },
      };
    }

    // 实现区块逻辑
    sayHello(args) {
      return `Hello from ${args.TEMP}!`;
    }

    logMessage(args) {
      console.log(`[Holloworld]: ${args.MESSAGE}`, this.list, this.runtime);
    }
    getStaticMenu(args) {
      return `静态菜单值${args.menu}`;
    }
    getDynamicMenu(args) {
      return `动态菜单值${args.DYNAMIC}`;
    }
    addText(args) {
      this.list.push(Scratch.Cast.toString(args.TEXT));
    }
    // 非沙箱环境下才可以运行
    // returnList() {
    //   return this.list.length > 0 ? this.list : ["暂无数据"];
    // }
    showHide() {
      const target = Scratch.vm.runtime.getEditingTarget();
      console.log(target);
      if (!target) return;
      target.setVisible(!target.visible);
    }
  }

  // 注册拓展
  Scratch.extensions.register(new Holloworld());
})(Scratch);
