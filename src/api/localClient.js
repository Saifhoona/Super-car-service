export const db = {
  auth: { isAuthenticated: async () => true, me: async () => null },
  entities: new Proxy({}, {
    get: () => ({
      filter: async () => [],
      get: async () => null,
      create: async () => ({}),
      update: async () => ({}),
      delete: async () => ({}),
    }),
  }),
  integrations: { Core: { UploadFile: async () => ({ file_url: '' }) } },
};

export default db;
