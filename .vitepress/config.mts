import { defineConfig } from "vitepress";

const baiduAnalyticsScript = `
var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?3923bc3d16b93b94e578e9f3d48494fe";
  var s = document.getElementsByTagName("script")[0]; 
  s.parentNode.insertBefore(hm, s);
})();
`;

export default defineConfig({
  title: "OPanel",
  description: "OPanel官方网站与文档",
  head: [
    ["link", { rel: "icon", href: "/static/favicon.png" }],
    ["script", {}, baiduAnalyticsScript]
  ],
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: "https://opanel.cn"
  },
  srcExclude: ["data/**"],
  themeConfig: {
    logo: "/static/logo.svg",

    nav: [
      { text: "主页", link: "/" },
      { text: "文档", link: "/docs/quick-start" },
      { text: "友链", link: "/links" },
      { text: "Wiki", link: "/wiki" },
      { text: "下载", link: "https://dist.opanel.cn" },
      { text: "捐助", link: "https://nocp.space/donate" },
    ],

    sidebar: {
      "/docs/": {
        base: "/docs/",
        items: [
          {
            text: "快速开始",
            link: "quick-start"
          },
          {
            text: "配置文件",
            link: "configuration"
          },
          {
            text: "指令",
            link: "commands"
          },
          {
            text: "常见问题",
            link: "faq"
          },
          {
            text: "平台与版本支持",
            link: "versions"
          },
          {
            text: "配置",
            items: [
              {
                text: "服务器重启配置",
                link: "restart-server"
              },
              {
                text: "MCP",
                link: "mcp"
              },
              {
                text: "连接到MCDR",
                link: "mcdr-bridge"
              },
              {
                text: "通过OIDC登录",
                link: "oidc"
              }
            ]
          },
          {
            text: "云服务商指南",
            base: "/docs/platforms/",
            items: [
              {
                text: "在雨云游戏云面板中使用OPanel",
                link: "rainyun"
              },
              {
                text: "在简幻欢中使用OPanel",
                link: "simpfun"
              }
            ]
          },
          {
            text: "扩展开发",
            base: "/docs/extension/",
            items: [
              {
                text: "快速入门",
                link: "quick-start"
              },
              {
                text: "extension.json",
                link: "extension-json"
              },
              {
                text: "事件监听",
                link: "events"
              },
              {
                text: "前端页面",
                link: "frontend"
              },
              {
                text: "后端接口",
                link: "backend"
              }
            ]
          },
          {
            text: "开发指南",
            base: "/docs/dev-guide/",
            items: [
              { text: "贡献指南", link: "contributing" },
              { text: "适配指南", link: "adaptation" },
              { text: "项目组成员", link: "project-members" },
            ]
          },
        ]
      },
      "/wiki/": {
        base: "/wiki/",
        items: [
          {
            items: [
              { text: "定时任务命令语法指南", link: "task-command" }
            ]
          },
          {
            items: [
              { text: "捐助说明", link: "donation" },
              { text: "项目组管理手册", link: "admin-handbook" },
              { text: "项目迭代流程", link: "iteration" },
            ]
          }
        ]
      }
    },

    socialLinks: [
      { icon: "qq", link: "https://qm.qq.com/q/1t1VHv1eHa" },
      { icon: "discord", link: "https://discord.gg/agFxufTMqC" },
      { icon: "github", link: "https://github.com/opanel-mc/opanel" },
    ],

    footer: {
      copyright: "Copyright © 2026 OPanel Project",
      message: "Released under the GPL-3.0 License"
    },

    search: {
      provider: "local",
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: "搜索",
                buttonAriaLabel: "搜索"
              },
              modal: {
                displayDetails: "显示详细列表",
                resetButtonTitle: "重置搜索",
                backButtonTitle: "关闭搜索",
                noResultsText: "找不到相关内容",
                footer: {
                  selectText: "选择",
                  selectKeyAriaLabel: "输入",
                  navigateText: "导航",
                  navigateUpKeyAriaLabel: "上箭头",
                  navigateDownKeyAriaLabel: "下箭头",
                  closeText: "关闭",
                  closeKeyAriaLabel: "esc"
                }
              }
            }
          }
        }
      }
    }
  },
  locales: {
    root: {
      label: "简体中文",
      lang: "zh-CN"
    },
    en: {
      label: "English",
      lang: "en",
      themeConfig: {
        nav: [
          { text: "Home", link: "/en" },
          { text: "Docs", link: "/en/docs/quick-start" },
          { text: "Links", link: "/en/links" },
          { text: "Download", link: "https://dist.opanel.cn" },
          { text: "Donate", link: "https://nocp.space/donate" },
        ],

        sidebar: {
          "/en/docs/": {
            base: "/en/docs/",
            items: [
              {
                text: "Quick Start",
                link: "quick-start"
              },
              {
                text: "Configuration",
                link: "configuration"
              },
              {
                text: "Commands",
                link: "commands"
              },
              {
                text: "FAQ",
                link: "faq"
              },
              {
                text: "Platform and Version Support",
                link: "versions"
              },
              {
                text: "References",
                items: [
                  {
                    text: "Server Restart Configuration",
                    link: "restart-server"
                  },
                  {
                    text: "MCP",
                    link: "mcp"
                  },
                  {
                    text: "Connecting to MCDR",
                    link: "mcdr-bridge"
                  },
                  {
                    text: "OIDC Login",
                    link: "oidc"
                  }
                ]
              },
              {
                text: "Extension Development",
                base: "/en/docs/extension/",
                items: [
                  {
                    text: "Quick Start",
                    link: "quick-start"
                  },
                  {
                    text: "extension.json",
                    link: "extension-json"
                  },
                  {
                    text: "Event Listeners",
                    link: "events"
                  },
                  {
                    text: "Frontend Pages",
                    link: "frontend"
                  },
                  {
                    text: "Backend API",
                    link: "backend"
                  }
                ]
              },
              {
                text: "Development",
                base: "/en/docs/dev-guide/",
                items: [
                  { text: "Contributing Guidelines", link: "contributing" },
                  { text: "Adaptation Guidelines", link: "adaptation" },
                  { text: "Project Members", link: "project-members" },
                ]
              },
            ]
          }
        },
      }
    }
  }
});
