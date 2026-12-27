import '@fontsource-variable/josefin-sans/index.css'
import '@fontsource/martel-sans/latin-400.css'
import '@fontsource/martel-sans/latin-700.css'
import './footer.css'
import '@fontsource-variable/playfair-display/index.css'
import '@fontsource-variable/geist/index.css'
import './style.css'
import { createIcons, Check, ArrowUpRight, Globe, MessagesSquare, PanelsTopLeft, BookOpen, Plus } from 'lucide'
import { incidents, services } from './sample.js'

const format = new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
const now = Date.now()
const date = days => format.format(now - days * 86400000)
const buttons = document.querySelectorAll('[data-days]')

document.querySelector('.history').hidden = incidents.length === 0
document.querySelector('#events').innerHTML = incidents.map(i => `
  <details><summary><time>${date(i.days)}</time><strong>${i.title}</strong><span>Resolved</span><i data-lucide="plus"></i></summary>
  <p>${i.service} · ${i.type} · ${i.minutes} minutes</p><p>${i.detail}</p></details>`).join('')

function render(days) {
  buttons.forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.days) === days))
  document.querySelector('#services').innerHTML = services.map(([name, icon]) => {
    const issues = incidents.filter(i => i.service === name && i.days < days)
    const lost = issues.reduce((sum,i) => sum + i.minutes, 0)
    const percent = (100*(1-lost/(days*1440))).toFixed(2)
    const bars = Array.from({length:days},(_,index) => {
      const age = days-index-1
      const issue = issues.find(i => i.days === age)
      const label = date(age) + ' · ' + (issue ? issue.type + ' for ' + issue.minutes + ' min' : 'Operational')
      return `<button class="bar ${issue?.type || ''}" aria-label="${label}" tabindex="${age===0?0:-1}" style="--anchor:${index/(days-1)*100}%"></button>`
    }).join('')
    return `<article><div class="row"><i data-lucide="${icon}"></i><h3>${name}</h3><span>${percent}%</span><small>Operational</small></div>
      <div class="chart" role="group" aria-label="${name} daily history, use arrow keys">${bars}</div></article>`
  }).join('') + `<div class="axis"><span>${date(days-1)}</span><span>Today</span></div>`
  createIcons({icons:{Check,ArrowUpRight,Globe,MessagesSquare,PanelsTopLeft,BookOpen,Plus}})
}
buttons.forEach(b => b.onclick = () => render(Number(b.dataset.days)))
const servicesPanel = document.querySelector('#services')
servicesPanel.onkeydown = e => {
  if (!e.target.matches('.bar')) return
  const next = {ArrowLeft:e.target.previousElementSibling, ArrowRight:e.target.nextElementSibling}[e.key]
  if (next) {e.preventDefault(); next.focus()}
  if (e.key === 'Escape') e.target.blur()
}
servicesPanel.onclick = e => {if(e.target.matches('.bar')) e.target.focus()}
render(90)

