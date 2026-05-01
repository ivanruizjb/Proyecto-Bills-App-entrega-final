export const environment = {
  production: false,

  apiBaseUrl: 'http://localhost:5201',

  endpoints: {
    expenses: '/expenses',
    expensesAdd: '/expenses',
    expensesUpdate: (id: number) => `/expenses/update/${id}`,
    expensesDelete: (id: number) => `/expenses/delete/${id}`
  }
};