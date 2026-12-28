// Runs before the page draws, so the right theme shows from the first frame.
(function () {
  var saved = null
  try { saved = localStorage.getItem('theme') } catch (e) { /* storage can be off */ }
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.classList.toggle('dark', dark)
})()
