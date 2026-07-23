const cores = {
  reset: '\x1b[0m',
  verde: '\x1b[32m',
  amarelo: '\x1b[33m',
  vermelho: '\x1b[31m',
  ciano: '\x1b[36m',
  magenta: '\x1b[35m',
  branco: '\x1b[37m',
  cinza: '\x1b[90m',
};

const logger = {
  info(mensagem) {
    console.log(`${cores.ciano}[INFO]${cores.reset} ${mensagem}`);
  },

  sucesso(mensagem) {
    console.log(`${cores.verde}[SUCESSO]${cores.reset} ${mensagem}`);
  },

  aviso(mensagem) {
    console.log(`${cores.amarelo}[AVISO]${cores.reset} ${mensagem}`);
  },

  erro(mensagem) {
    console.log(`${cores.vermelho}[ERRO]${cores.reset} ${mensagem}`);
  },

  dados(mensagem) {
    console.log(`${cores.magenta}[DADOS]${cores.reset} ${mensagem}`);
  },

  rota(mensagem) {
    console.log(`${cores.branco}[ROTA]${cores.reset} ${mensagem}`);
  },

  timestamp() {
    return `${cores.cinza}${new Date().toLocaleString('pt-BR')}${cores.reset}`;
  },
};

module.exports = logger;
