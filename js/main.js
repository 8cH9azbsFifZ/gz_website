---
layout: null
sitemap:
  exclude: 'yes'
---

document.addEventListener('DOMContentLoaded', function () {
  var cover = document.querySelector('.panel-cover')
  var content = document.querySelector('.content-wrapper')
  var nav = document.querySelector('.navigation-wrapper')
  var button = document.querySelector('.btn-mobile-menu')
  var icon = document.querySelector('.btn-mobile-menu__icon')

  function setMenu (open) {
    nav.classList.toggle('visible', open)
    icon.classList.toggle('fa-bars', !open)
    icon.classList.toggle('fa-times', open)
    button.setAttribute('aria-expanded', String(open))
  }

  var path = window.location.pathname
  var isHome = path === '{{ site.baseurl }}/' || path === '{{ site.baseurl }}/index.html'
  if (!isHome || window.location.hash === '#blog') {
    cover.classList.add('panel-cover--collapsed')
  }

  button.addEventListener('click', function () {
    setMenu(!nav.classList.contains('visible'))
  })

  document.querySelector('a.blog-button').addEventListener('click', function () {
    setMenu(false)
    if (cover.classList.contains('panel-cover--collapsed')) return
    if (window.innerWidth <= 960) {
      content.classList.add('animated', 'slideInRight')
    } else {
      cover.classList.add('panel-cover--animate')
    }
    cover.classList.add('panel-cover--collapsed')
  })
})
