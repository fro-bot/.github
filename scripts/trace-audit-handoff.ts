import process from 'node:process'
import {main} from '@fro-bot/reports/trace-audit-handoff-cli'

if (import.meta.url === `file://${process.argv[1]}`) {
  await main()
}
