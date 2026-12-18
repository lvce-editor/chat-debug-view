// Serve the locally built chat debug view worker instead of the copy bundled with the server.
process.argv.push(`--link=${new URL('../../../.tmp/dist-chat-debug-view', import.meta.url).href}`)

await import('@lvce-editor/server/bin/server.js')
