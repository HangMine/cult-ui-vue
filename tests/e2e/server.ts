import { preview } from 'vite'
export default async function setup() {
  const server = await preview({
    logLevel: 'error',
    preview: { host: '127.0.0.1', port: 25480, strictPort: false, open: false },
  })
  const address = server.httpServer.address()
  if (!address || typeof address === 'string') throw new Error('No listening port for the test preview')
  process.env.CULT_TEST_URL = 'http://127.0.0.1:' + address.port
  return async () => {
    if ('closeAllConnections' in server.httpServer) server.httpServer.closeAllConnections()
    await server.close()
  }
}
