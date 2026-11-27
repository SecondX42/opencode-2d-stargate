import { Plugin } from "@opencode/plugin/gui"

/**
 * Declarations read by the host before setup runs. The plugin id is assigned
 * by the server part, not here.
 */
export const definition = Plugin.define({
  i18n: {
    en: {
      "command.open": "Open 2D stargate",
      "command.open.description": "Show or hide the floating 2D stargate window",
      "panel.title": "2D stargate",
      "toast.noSession": "Open a session to show the stargate",
      "window.close": "Close",
      "window.settings": "Settings",
      "window.drag": "Drag by the grip or the top edge · double-click to reset",
    },
    ru: {
      "command.open": "Открыть 2D stargate",
      "command.open.description": "Показать или скрыть плавающее окно 2D stargate",
      "panel.title": "2D stargate",
      "toast.noSession": "Откройте сессию, чтобы показать stargate",
      "window.close": "Закрыть",
      "window.settings": "Настройки",
      "window.drag": "Тяните за ⠿ или верхнюю полосу · двойной клик — сброс",
    },
  },
})
