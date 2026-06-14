// ══════════════════════════════════════════════════════
// Exercício — Orientação a Objetos em JavaScript
// Branch: oo_js
// ══════════════════════════════════════════════════════

// ──────────────────────────────────────────────────────
// CLASSE BASE (Abstração)
// Representa um Veículo genérico
// ──────────────────────────────────────────────────────
class Veiculo {
  constructor(marca, modelo, ano, cor) {
    this.marca  = marca;
    this.modelo = modelo;
    this.ano    = ano;
    this.cor    = cor;
    this.ligado = false;
  }

  // Método: ligar o veículo
  ligar() {
    if (this.ligado) {
      console.log(`${this.modelo} já está ligado.`);
    } else {
      this.ligado = true;
      console.log(`${this.modelo} foi ligado. ✅`);
    }
  }

  // Método: desligar o veículo
  desligar() {
    if (!this.ligado) {
      console.log(`${this.modelo} já está desligado.`);
    } else {
      this.ligado = false;
      console.log(`${this.modelo} foi desligado. 🔴`);
    }
  }

  // Método: exibir informações do veículo
  exibirInfo() {
    console.log(
      `🚗 ${this.marca} ${this.modelo} (${this.ano}) — Cor: ${this.cor} | Status: ${this.ligado ? 'Ligado' : 'Desligado'}`
    );
  }
}


// ──────────────────────────────────────────────────────
// CLASSE HERDEIRA 1 — Carro
// Herda de Veiculo e adiciona propriedades específicas
// ──────────────────────────────────────────────────────
class Carro extends Veiculo {
  constructor(marca, modelo, ano, cor, portas) {
    // Chama o construtor da classe pai
    super(marca, modelo, ano, cor);
    this.portas = portas;
  }

  // Método específico do Carro
  abrirPortaMalas() {
    console.log(`🔓 Porta-malas do ${this.modelo} aberto!`);
  }

  // Sobrescreve o método exibirInfo()
  exibirInfo() {
    super.exibirInfo();
    console.log(`   Portas: ${this.portas}`);
  }
}


// ──────────────────────────────────────────────────────
// CLASSE HERDEIRA 2 — Moto
// Herda de Veiculo e adiciona propriedades específicas
// ──────────────────────────────────────────────────────
class Moto extends Veiculo {
  constructor(marca, modelo, ano, cor, cilindradas) {
    super(marca, modelo, ano, cor);
    this.cilindradas = cilindradas;
  }

  // Método específico da Moto
  empinar() {
    if (!this.ligado) {
      console.log(`❌ Ligue a ${this.modelo} antes de empinar!`);
    } else {
      console.log(`🏍️ ${this.modelo} empinando!`);
    }
  }

  // Sobrescreve o método exibirInfo()
  exibirInfo() {
    super.exibirInfo();
    console.log(`   Cilindradas: ${this.cilindradas}cc`);
  }
}


// ──────────────────────────────────────────────────────
// CLASSE HERDEIRA 3 — Caminhao
// Herda de Veiculo e adiciona propriedades específicas
// ──────────────────────────────────────────────────────
class Caminhao extends Veiculo {
  constructor(marca, modelo, ano, cor, capacidadeToneladas) {
    super(marca, modelo, ano, cor);
    this.capacidadeToneladas = capacidadeToneladas;
  }

  // Método específico do Caminhão
  carregar(carga) {
    console.log(`📦 ${this.modelo} carregado com: ${carga} (${this.capacidadeToneladas}t de capacidade)`);
  }

  // Sobrescreve o método exibirInfo()
  exibirInfo() {
    super.exibirInfo();
    console.log(`   Capacidade: ${this.capacidadeToneladas} toneladas`);
  }
}


// ══════════════════════════════════════════════════════
// INSTÂNCIAS DE OBJETOS
// ══════════════════════════════════════════════════════

console.log('═══════════════════════════════════');
console.log('  ORIENTAÇÃO A OBJETOS — VEÍCULOS  ');
console.log('═══════════════════════════════════\n');

// Instância 1 — Carro
const carro1 = new Carro('Toyota', 'Corolla', 2023, 'Prata', 4);

console.log('--- Carro 1: Toyota Corolla ---');
carro1.exibirInfo();
carro1.ligar();
carro1.abrirPortaMalas();
carro1.desligar();

console.log('');

// Instância 2 — Carro
const carro2 = new Carro('Honda', 'Civic', 2022, 'Preto', 4);

console.log('--- Carro 2: Honda Civic ---');
carro2.exibirInfo();
carro2.ligar();
carro2.ligar(); // tenta ligar de novo (já está ligado)
carro2.desligar();

console.log('');

// Instância 3 — Moto
const moto1 = new Moto('Yamaha', 'MT-07', 2024, 'Azul', 689);

console.log('--- Moto: Yamaha MT-07 ---');
moto1.exibirInfo();
moto1.empinar();    // tenta empinar desligada
moto1.ligar();
moto1.empinar();    // empina ligada
moto1.desligar();

console.log('');

// Instância 4 — Caminhão
const caminhao1 = new Caminhao('Volvo', 'FH 540', 2021, 'Branco', 25);

console.log('--- Caminhão: Volvo FH 540 ---');
caminhao1.exibirInfo();
caminhao1.ligar();
caminhao1.carregar('Eletrônicos — São Paulo para Brasília');
caminhao1.desligar();

console.log('');
console.log('═══════════════════════════════════');
console.log('  Verificação de herança (instanceof)');
console.log('═══════════════════════════════════');

// instanceof — verifica a cadeia de herança
console.log(`carro1  instanceof Carro?    ${carro1   instanceof Carro}`);    // true
console.log(`carro1  instanceof Veiculo?  ${carro1   instanceof Veiculo}`);  // true
console.log(`moto1   instanceof Moto?     ${moto1    instanceof Moto}`);     // true
console.log(`moto1   instanceof Veiculo?  ${moto1    instanceof Veiculo}`);  // true
console.log(`moto1   instanceof Carro?    ${moto1    instanceof Carro}`);    // false
