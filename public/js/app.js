(function () {
  var showChar = 1400
  var ellipsestext = '...'
  var moretext = 'more'
  var lesstext = 'less'

  document.querySelectorAll('.more').forEach(function (el) {
    var content = el.innerHTML
    if (content.length <= showChar) return

    var c = content.substr(0, showChar)
    var h = content.substr(showChar - 1, content.length - showChar)
    el.innerHTML =
      c +
      '<span class="moreelipses">' +
      ellipsestext +
      '</span>&nbsp;<span class="morecontent"><span>' +
      h +
      '</span>&nbsp;&nbsp;<a href="#" class="morelink">' +
      moretext +
      '</a></span>'

    var link = el.querySelector('.morelink')
    if (!link) return

    link.addEventListener('click', function (e) {
      e.preventDefault()
      var isLess = link.classList.contains('less')
      if (isLess) {
        link.classList.remove('less')
        link.textContent = moretext
      } else {
        link.classList.add('less')
        link.textContent = lesstext
      }
      link.parentElement.previousElementSibling.style.display = isLess ? '' : 'none'
      link.previousElementSibling.style.display = isLess ? 'none' : ''
    })
  })

  var cvNav = document.getElementById('listcv')
  if (!cvNav) return

  var links = cvNav.querySelectorAll('a[href^="#"]')
  var sections = []

  links.forEach(function (link) {
    var id = link.getAttribute('href').slice(1)
    var section = document.getElementById(id)
    if (section) sections.push({ link: link, section: section })

    link.addEventListener('click', function (e) {
      e.preventDefault()
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.replaceState(null, '', '#' + id)
    })
  })

  function updateActive() {
    var current = sections[0]
    var offset = 80

    sections.forEach(function (item) {
      if (item.section.getBoundingClientRect().top - offset <= 0) {
        current = item
      }
    })

    links.forEach(function (link) {
      link.classList.remove('active')
    })
    if (current) current.link.classList.add('active')
  }

  window.addEventListener('scroll', updateActive, { passive: true })
  updateActive()
})()
