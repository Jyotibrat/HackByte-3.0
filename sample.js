// Fictional monitoring data. Days are offsets from today in UTC.
export const services = [
  ['Website', 'globe'],
  ['Flanora Chat', 'messages-square'],
  ['Floor plan generation', 'panels-top-left'],
  ['Documentation', 'book-open']
]
export const incidents = [
  /* Sample incidents disabled until there is real history.
  { service: 'Floor plan generation', days: 8, minutes: 23, type: 'Degraded', title: 'Slower floor plan generation', detail: 'Requests took longer than usual while the rendering queue cleared. All queued plans completed.' },
  { service: 'Flanora Chat', days: 24, minutes: 12, type: 'Outage', title: 'Chat temporarily unavailable', detail: 'A connection issue prevented new conversations from starting. Access was restored after reconnecting the chat service.' },
  { service: 'Website', days: 52, minutes: 17, type: 'Degraded', title: 'Delayed image loading', detail: 'Showcase images loaded slowly. Refreshing the image cache restored normal response times.' }
  */
]
