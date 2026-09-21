<template>
  <div>
    <div class="alert alert-warning">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
      <div>
        <strong>{{ $t('admin.prepareTickets') }}:</strong> {{ $t('admin.ticketExplanation') }}
      </div>
    </div>

    <div class="card mb-14">
      <div class="section-title mb-12">{{ $t('admin.selectTrip') }}</div>
      <div class="select-trip-grid">
        <div 
          v-for="tr in eligibleTrips" 
          :key="tr.id" 
          class="select-trip-item"
          :class="{ active: selectedTripId === tr.id }"
          @click="selectedTripId = tr.id"
        >
          <div class="select-trip-img" :style="{ backgroundImage: `url(${tr.image})` }"></div>
          <div class="select-trip-info">
            <div class="select-trip-name">{{ tr.name }}</div>
            <div class="select-trip-dest">{{ tr.destination }}</div>
            <div class="select-trip-meta">
              <span>{{ tr.registered }} {{ $t('admin.registered') }}</span>
              <span>·</span>
              <span>{{ tr.places }} {{ $t('admin.winners') }}</span>
              <span>·</span>
              <span>{{ $t('admin.chanceParam') }}: {{ tr.chanceParameter }}</span>
              <span>·</span>
              <span>{{ $t('admin.totalTickets') }}: {{ store.getTripTotalTickets(tr.id) }}</span>
            </div>
          </div>
          <StatusBadge :trip-status="tr.status" />
        </div>
      </div>
    </div>

    <template v-if="selectedTrip">
      <div class="card mb-14">
        <div class="flex items-center justify-between" style="gap:14px;flex-wrap:wrap">
          <div>
            <div class="section-title">{{ selectedTrip.name }}</div>
            <div class="text-muted" style="font-size:12px">
              {{ selectedTrip.destination }} · {{ selectedTrip.date }} · 
              {{ selectedTrip.registered }} {{ $t('admin.registered') }} · 
              {{ selectedTrip.places }} {{ $t('admin.winners') }} · 
              {{ $t('admin.chanceParam') }}: {{ selectedTrip.chanceParameter }} · 
              {{ $t('admin.totalTickets') }}: {{ totalTickets }}
            </div>
          </div>
          <div class="flex gap-6">
            <button class="btn btn-ghost" @click="exportPDF">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              {{ $t('admin.export') }} PDF
            </button>
            <button class="btn btn-ghost" @click="printList">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              {{ $t('admin.print') }}
            </button>
            <button class="btn btn-primary" @click="prepareTickets">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
              {{ $t('admin.prepareTickets') }}
            </button>
          </div>
        </div>
      </div>

      <div v-if="existingWinners.length" class="alert alert-info">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
        <div>{{ $t('admin.winnersRecorded') }}</div>
      </div>

      <div class="section-head">
        <div class="section-title">{{ $t('admin.registeredEmps') }} ({{ tripRegs.length }})</div>
        <div class="text-muted text-sm">
          {{ $t('admin.totalTickets') }}: {{ totalTickets }}
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>{{ $t('admin.empName') }}</th>
              <th>{{ $t('admin.empId') }}</th>
              <th>{{ $t('reg.date') }}</th>
              <th>{{ $t('admin.chanceFactor') }} ({{ $t('admin.tickets') }})</th>
              <th>{{ $t('reg.status') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(r, i) in tripRegs" :key="r.id">
              <td><strong>{{ i + 1 }}</strong></td>
              <td><strong>{{ r.empName }}</strong></td>
              <td class="text-muted">{{ r.empId }}</td>
              <td>{{ r.date }}</td>
              <td><span class="badge badge-info">{{ r.chanceFactor }}</span></td>
              <td><StatusBadge :registration="r" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import jsPDF from 'jspdf'
import 'jspdf-autotable'

const store = useAppStore()
const { t } = useI18n()

const eligibleTrips = computed(() => store.trips.filter(t => t.registered > 0))
const selectedTripId = ref(eligibleTrips.value[0]?.id || null)
const selectedTrip = computed(() => store.trips.find(t => t.id === selectedTripId.value))
const tripRegs = computed(() => selectedTrip.value ? store.registrations.filter(r => r.tripId === selectedTrip.value.id) : [])
const existingWinners = computed(() => selectedTrip.value ? store.winners.filter(w => w.tripId === selectedTrip.value.id) : [])
const totalTickets = computed(() => tripRegs.value.reduce((sum, r) => sum + r.chanceFactor, 0))

function exportPDF() {
  const trip = selectedTrip.value
  const regs = tripRegs.value
  const total = totalTickets.value

  const doc = new jsPDF()

  // Header
  doc.setFontSize(20)
  doc.setTextColor(11, 61, 145)
  doc.text('SONATRACH STAH', 105, 20, { align: 'center' })

  doc.setFontSize(14)
  doc.setTextColor(51, 51, 51)
  doc.text(trip.name, 105, 30, { align: 'center' })

  doc.setFontSize(10)
  doc.setTextColor(100, 100, 100)
  doc.text(`${t('trip.destination')}: ${trip.destination}`, 105, 38, { align: 'center' })
  doc.text(`${t('trip.date')}: ${trip.date}`, 105, 44, { align: 'center' })

  // Summary box
  doc.setFillColor(245, 246, 249)
  doc.rect(20, 50, 170, 25, 'F')
  doc.setFontSize(10)
  doc.setTextColor(11, 61, 145)
  doc.text(`${t('admin.chanceParam')}: ${trip.chanceParameter}`, 105, 58, { align: 'center' })
  doc.text(`${t('admin.registeredEmps')}: ${regs.length}    |    ${t('admin.totalTickets')}: ${total}    |    ${t('trip.places')}: ${trip.places}`, 105, 68, { align: 'center' })

  // Table
  const tableData = regs.map((r, i) => [
    i + 1,
    r.empName,
    r.empId,
    r.date,
    r.chanceFactor
  ])

  doc.autoTable({
    startY: 85,
    head: [['#', t('admin.empName'), t('admin.empId'), t('reg.date'), `${t('admin.chanceFactor')} (${t('admin.tickets')})`]],
    body: tableData,
    theme: 'grid',
    headStyles: {
      fillColor: [11, 61, 145],
      textColor: [255, 255, 255],
      fontStyle: 'bold'
    },
    alternateRowStyles: { fillColor: [249, 249, 249] },
    styles: { fontSize: 9, cellPadding: 4 }
  })

  // Footer
  const pageCount = doc.internal.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setTextColor(150, 150, 150)
    doc.text(
      `${trip.name} — ${new Date().toLocaleString()} — SONATRACH STAH — Page ${i}/${pageCount}`,
      105, doc.internal.pageSize.height - 10, { align: 'center' }
    )
  }

  doc.save(`${trip.name.replace(/\s+/g, '_')}_Draw_Prep.pdf`)
  store.addLog('Admin', `Exported PDF for ${trip.name}`, trip.name)
  store.toast('PDF exported successfully', 'success')
}

function printList() {
  const trip = selectedTrip.value
  const regs = tripRegs.value
  const total = totalTickets.value

  let html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
    <title>${trip.name} - Draw Preparation</title>
    <style>
      @page { margin: 1.5cm; }
      body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
      .header { text-align: center; margin-bottom: 20px; border-bottom: 3px solid #0b3d91; padding-bottom: 15px; }
      .header h1 { color: #0b3d91; margin: 0 0 8px; font-size: 22px; }
      .header h2 { margin: 8px 0; color: #333; font-size: 18px; }
      .header p { margin: 4px 0; color: #666; font-size: 13px; }
      .summary { background: #f5f6f9; padding: 12px 16px; border-radius: 6px; margin: 15px 0; font-size: 13px; display: flex; justify-content: space-around; }
      .summary strong { color: #0b3d91; }
      table { width: 100%; border-collapse: collapse; margin-top: 15px; }
      th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; font-size: 12px; }
      th { background: #0b3d91; color: white; font-weight: 600; }
      tr:nth-child(even) { background: #f9f9f9; }
      .footer { margin-top: 30px; text-align: center; font-size: 10px; color: #999; border-top: 1px solid #ddd; padding-top: 10px; }
    </style></head><body>
    <div class="header">
      <h1>SONATRACH STAH</h1>
      <h2>${trip.name}</h2>
      <p>${trip.destination} — ${trip.date}</p>
    </div>
    <div class="summary">
      <div><strong>${t('admin.chanceParam')}:</strong> ${trip.chanceParameter}</div>
      <div><strong>${t('admin.registeredEmps')}:</strong> ${regs.length}</div>
      <div><strong>${t('admin.totalTickets')}:</strong> ${total}</div>
      <div><strong>${t('trip.places')}:</strong> ${trip.places}</div>
    </div>
    <table>
      <thead><tr><th>#</th><th>${t('admin.empName')}</th><th>${t('admin.empId')}</th><th>${t('reg.date')}</th><th>${t('admin.chanceFactor')} (${t('admin.tickets')})</th></tr></thead>
      <tbody>`

  regs.forEach((r, i) => {
    html += `<tr><td>${i + 1}</td><td>${r.empName}</td><td>${r.empId}</td><td>${r.date}</td><td><strong>${r.chanceFactor}</strong></td></tr>`
  })

  html += `</tbody></table>
    <div class="footer">${new Date().toLocaleString()} — SONATRACH STAH</div>
    </body></html>`

  const w = window.open('', '_blank')
  w.document.write(html)
  w.document.close()
  setTimeout(() => { w.focus(); w.print() }, 500)
  store.addLog('Admin', `Printed list for ${trip.name}`, trip.name)
  store.toast('Print dialog opened', 'success')
}

function prepareTickets() {
  const trip = selectedTrip.value
  const regs = tripRegs.value
  const total = totalTickets.value

  let html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
    <title>${trip.name} - Physical Tickets</title>
    <style>
      @page { margin: 1cm; size: A4; }
      body { font-family: Arial, sans-serif; padding: 10px; color: #333; }
      .page-header { text-align: center; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #0b3d91; }
      .page-header h1 { color: #0b3d91; margin: 0; font-size: 18px; }
      .page-header p { margin: 4px 0; color: #666; font-size: 11px; }
      .ticket-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
      .ticket { 
        border: 2px dashed #0b3d91; border-radius: 8px; padding: 12px 8px; 
        text-align: center; page-break-inside: avoid; background: #fff;
      }
      .ticket-header { font-size: 8px; color: #999; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
      .ticket-number { font-size: 20px; font-weight: bold; color: #0b3d91; margin: 4px 0; }
      .ticket-name { font-size: 13px; font-weight: bold; color: #333; margin: 6px 0 2px; }
      .ticket-id { font-size: 10px; color: #666; }
      .ticket-trip { font-size: 9px; color: #999; margin-top: 8px; border-top: 1px dashed #ddd; padding-top: 6px; }
      .footer { margin-top: 20px; text-align: center; font-size: 9px; color: #999; }
    </style></head><body>
    <div class="page-header">
      <h1>SONATRACH STAH — ${t('admin.prepareTickets')}</h1>
      <p>${trip.name} — ${trip.destination} — ${trip.date}</p>
      <p>${t('admin.registeredEmps')}: ${regs.length} | ${t('admin.chanceParam')}: ${trip.chanceParameter} | ${t('admin.totalTickets')}: ${total}</p>
    </div>
    <div class="ticket-grid">`

  let ticketNumber = 1

  // Continuous grid - all tickets flow together
  regs.forEach(r => {
    for (let i = 0; i < r.chanceFactor; i++) {
      html += `
        <div class="ticket">
          <div class="ticket-header">SONATRACH STAH</div>
          <div class="ticket-number">#${String(ticketNumber).padStart(3, '0')}</div>
          <div class="ticket-name">${r.empName}</div>
          <div class="ticket-id">${r.empId}</div>
          <div class="ticket-trip">${trip.name}</div>
        </div>`
      ticketNumber++
    }
  })

  html += `</div>
    <div class="footer">
      <p>${t('admin.noAuto')}</p>
      <p>${new Date().toLocaleString()} — SONATRACH STAH</p>
    </div>
    </body></html>`

  const w = window.open('', '_blank')
  w.document.write(html)
  w.document.close()
  setTimeout(() => { w.focus(); w.print() }, 500)
  store.addLog('Admin', `Prepared tickets for ${trip.name}`, trip.name)
  store.toast('Physical tickets generated for printing', 'success')
}
</script>

<style scoped>
.select-trip-grid { display: flex; flex-direction: column; gap: 8px; }
.select-trip-item { display: flex; align-items: center; gap: 12px; padding: 10px; border: 1px solid var(--border); border-radius: var(--r); cursor: pointer; transition: all 0.15s; }
.select-trip-item:hover { background: var(--bg-soft); border-color: var(--primary); }
.select-trip-item.active { background: var(--primary-50); border-color: var(--primary); }
.select-trip-img { width: 48px; height: 48px; border-radius: var(--r-sm); background-size: cover; background-position: center; flex-shrink: 0; }
.select-trip-info { flex: 1; min-width: 0; }
.select-trip-name { font-weight: 600; font-size: 13px; }
.select-trip-dest { font-size: 11px; color: var(--text-muted); }
.select-trip-meta { display: flex; gap: 6px; font-size: 11px; color: var(--text-muted); margin-top: 2px; flex-wrap: wrap; }
</style>