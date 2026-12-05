/* Menu recolhível (celular) e alternância de tema claro/noite */
;(function () {
  const rootElement = document.documentElement

  /* Tema: a escolha fica salva no navegador; o padrão é o tema claro */
  const themeButton = document.querySelector(".theme-btn")

  function applyTheme(isDarkTheme) {
    if (isDarkTheme) {
      rootElement.dataset.theme = "dark"
    } else {
      delete rootElement.dataset.theme
    }

    if (themeButton) {
      themeButton.setAttribute("aria-pressed", isDarkTheme ? "true" : "false")
      themeButton.setAttribute("aria-label", isDarkTheme ? "Voltar ao tema claro" : "Ativar tema noite")
    }
  }

  if (themeButton) {
    applyTheme(rootElement.dataset.theme === "dark")

    themeButton.addEventListener("click", function () {
      const shouldUseDarkTheme = rootElement.dataset.theme !== "dark"
      applyTheme(shouldUseDarkTheme)

      try {
        localStorage.setItem("tema", shouldUseDarkTheme ? "dark" : "light")
      } catch (storageError) {}
    })
  }

  /* Menu: botão "Menu" abre e fecha a navegação em telas estreitas */
  const menuButton = document.querySelector(".menu-btn")
  const navigationMenu = document.getElementById("menu")

  if (menuButton && navigationMenu) {
    function setMenuOpen(isMenuOpen) {
      navigationMenu.classList.toggle("open", isMenuOpen)
      menuButton.setAttribute("aria-expanded", isMenuOpen ? "true" : "false")

      const menuLabel = menuButton.querySelector("span")
      if (menuLabel) {
        menuLabel.textContent = isMenuOpen ? "Fechar" : "Menu"
      }
    }

    menuButton.addEventListener("click", function () {
      const isCurrentlyOpen = navigationMenu.classList.contains("open")
      setMenuOpen(!isCurrentlyOpen)
    })

    navigationMenu.addEventListener("click", function (clickEvent) {
      if (clickEvent.target.closest("a")) {
        setMenuOpen(false)
      }
    })

    document.addEventListener("keydown", function (keyEvent) {
      if (keyEvent.key === "Escape" && navigationMenu.classList.contains("open")) {
        setMenuOpen(false)
        menuButton.focus()
      }
    })
  }
})()
