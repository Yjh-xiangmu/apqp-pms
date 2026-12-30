// 极简顶部加载条（路由切换时显示）
let bar: HTMLDivElement | null = null
let timer: number | undefined

export default {
  start() {
    if (!bar) {
      bar = document.createElement('div')
      bar.style.cssText = 'position:fixed;top:0;left:0;height:2px;background:#1f6feb;z-index:9999;transition:width .3s,opacity .3s;'
      document.body.appendChild(bar)
    }
    clearTimeout(timer)
    bar.style.opacity = '1'
    bar.style.width = '30%'
    timer = window.setTimeout(() => bar && (bar.style.width = '80%'), 200)
  },
  done() {
    if (!bar) return
    clearTimeout(timer)
    bar.style.width = '100%'
    window.setTimeout(() => {
      if (bar) {
        bar.style.opacity = '0'
        bar.style.width = '0'
      }
    }, 250)
  }
}
