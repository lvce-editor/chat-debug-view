import { access, cp } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { root } from './root.ts'

const sharedProcessPath = join(root, 'node_modules', '@lvce-editor', 'shared-process', 'index.js')

const sharedProcessUrl = pathToFileURL(sharedProcessPath).toString()

const sharedProcess = await import(sharedProcessUrl)

process.env.PATH_PREFIX = '/chat-debug-view'
const { commitHash } = await sharedProcess.exportStatic({
  root,
  extensionPath: '',
  testPath: 'packages/e2e',
})

// Replace the chat debug view worker bundled with the server by the local build.
const localWorkerPath = join(root, '.tmp', 'dist-chat-debug-view', 'dist', 'chatDebugViewWorkerMain.js')
const exportedWorkerPath = join(root, 'dist', commitHash, 'packages', 'chat-debug-view', 'dist', 'chatDebugViewWorkerMain.js')

try {
  await access(exportedWorkerPath)
} catch {
  throw new Error(`chat debug view worker not found in static export: ${exportedWorkerPath}`)
}
await cp(localWorkerPath, exportedWorkerPath)

await cp(join(root, 'dist'), join(root, '.tmp', 'static'), { recursive: true })
