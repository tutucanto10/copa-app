require('dotenv').config()
const { notificarTodos } = require('../src/services/pushService')
const prisma = require('../src/config/prisma')

async function main() {
  const result = await notificarTodos(
    '🏆 Quartas de Final abertas!',
    'As oitavas acabaram — faça suas apostas para as quartas antes das partidas começarem!',
    '/'
  )
  console.log(`✅ Notificação enviada: ${result.enviadas}/${result.total} dispositivos`)
}

main().catch(console.error).finally(() => prisma.$disconnect())
