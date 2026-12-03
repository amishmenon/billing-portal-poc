import { portalEs } from './portalEs';
import type { Messages } from './types';

export const es = {
  document: {
    title: 'POC del portal de facturación',
    description: 'Prueba de concepto independiente del microfrontend del portal de facturación'
  },
  app: {
    brand: 'Portal de facturación',
    pocLabel: 'POC — datos sintéticos',
    billToAccount: 'Cuenta bill-to',
    backToMax: 'Volver a maX Portal',
    pageNotFound: 'Página no encontrada',
    pageNotFoundBody: 'La página solicitada del POC del portal de facturación no existe.',
    goToOpenInvoices: 'Ir a facturas abiertas'
  },
  invoices: {
    eyebrow: 'Facturas',
    title: 'Facturas abiertas',
    asOf: 'Al {{asOf}}',
    retrieving: 'Obteniendo los datos sintéticos actuales',
    updating: 'Actualizando…',
    summaryLabel: 'Resumen de facturas',
    matchingInvoices: 'Facturas coincidentes',
    openBalance: 'Saldo abierto',
    filtersLabel: 'Filtros de facturas',
    search: 'Buscar facturas',
    searchPlaceholder: 'Factura, OC, orden de venta, trabajo o destino',
    startDate: 'Fecha inicial',
    endDate: 'Fecha final',
    branch: 'Sucursal',
    allBranches: 'Todas las sucursales',
    status: 'Estado',
    allStatuses: 'Todos los estados',
    aging: 'Antigüedad',
    allAging: 'Toda la antigüedad',
    clearFilters: 'Borrar filtros',
    resultsLabel: 'Resultados de facturas abiertas',
    loadingTitle: 'Cargando facturas abiertas',
    loadingBody: 'Obteniendo registros sintéticos de facturación…',
    errorTitle: 'No se pudieron cargar las facturas',
    errorBody: 'El servicio sintético de facturas devolvió un error. Intenta la solicitud de nuevo.',
    retry: 'Reintentar',
    emptyTitle: 'No se encontraron facturas abiertas',
    emptyBody: 'Prueba cambiar los filtros, la cuenta o el escenario de prueba.',
    selectAll: 'Seleccionar todas las facturas de esta página',
    selectInvoice: 'Seleccionar factura {{invoiceNumber}}',
    columns: {
      invoice: 'Factura',
      invoiceDate: 'Fecha de factura',
      dueDate: 'Fecha de vencimiento',
      poNumber: 'Número de OC',
      salesOrder: 'Orden de venta',
      job: 'Trabajo',
      shipTo: 'Destino',
      branch: 'Sucursal',
      amount: 'Importe',
      balance: 'Saldo',
      status: 'Estado',
      aging: 'Antigüedad'
    },
    statusLabels: {
      OPEN: 'Abierta',
      PAST_DUE: 'Vencida',
      DISPUTED: 'En disputa'
    },
    agingLabels: {
      CURRENT: 'Vigente',
      DAYS_1_30: '1–30 días',
      DAYS_31_60: '31–60 días',
      DAYS_61_90: '61–90 días',
      OVER_90: 'Más de 90 días'
    },
    showing: 'Mostrando {{from}}–{{to}} de {{total}}',
    rowsPerPage: 'Filas por página',
    previous: 'Anterior',
    next: 'Siguiente',
    pageOf: 'Página {{page}} de {{pages}}',
    invoicesSelected: '{{count}} facturas seleccionadas',
    selectedBalance: 'Saldo seleccionado',
    paymentsUnavailable: 'Los pagos no están disponibles en este POC.'
  },
  portal: portalEs
} satisfies Messages;
