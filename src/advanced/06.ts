// TDA (Tell Don’t Ask)

// class Conta {
//   constructor(private saldo: number) {}

//   public getSaldo(): number {
//     return this.saldo;
//   }

//   public setSaldo(valor: number): void {
//     this.saldo = valor;
//   }
// }

// const conta = new Conta(0);
// if (conta.getSaldo() >= 1000) {
//   const saldoAtual = conta.getSaldo();
//     conta.setSaldo(saldoAtual - 1000);
// }

class Conta {
  constructor(private saldo: number) {}

  public getSaldo(): number {
    return this.saldo;
  }

  public sacar(valor: number): boolean {
    if (this.saldo >= valor) {
      this.saldo -= valor;
      return true;
    } else {
      console.log("Saldo insuficiente");
      return false;
    }
  }
}

const conta = new Conta(2000);
conta.sacar(1000);

export {}