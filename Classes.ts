// ─── ESTADO INTRÍNSECO ────────────────────────────────────────────────────────
// Dados compartilhados entre as árvores da mesma espécie.
// Um único objeto por espécie, independente de quantas árvores existam.
export class TreeFlyweight {
    constructor(
        public readonly especie: string,
        public readonly textura: string,
        public readonly projecaoDeSombra: number   // metros
    ) {}

    get bytesOcupados(): number {
        const bytesEspecie  = this.especie.length  * 2 + 32;  // UTF-16 + overhead de string
        const bytesTextura  = this.textura.length  * 2 + 32;
        const bytesProjecao = 8;                               // number = 8 bytes
        return bytesEspecie + bytesTextura + bytesProjecao;
    }
}

// ─── FÁBRICA / CACHE ──────────────────────────────────────────────────────────
// Garante que só existe um flyweight por espécie.
export class TreeFlyweightFactory {
    private cache: Map<string, TreeFlyweight> = new Map();

    getFlyweight(especie: string, textura: string, projecaoDeSombra: number): TreeFlyweight {
        if (!this.cache.has(especie)) {
            this.cache.set(especie, new TreeFlyweight(especie, textura, projecaoDeSombra));
            console.log(`  [Factory] Novo flyweight criado  → "${especie}"`);
        }
        return this.cache.get(especie)!;
    }

    get totalFlyweights(): number {
        return this.cache.size;
    }

    get bytesTotais(): number {
        let total = 0;
        this.cache.forEach(fw => (total += fw.bytesOcupados));
        return total;
    }
}

// ─── ESTADO EXTRÍNSECO ────────────────────────────────────────────────────────
// Dados únicos por árvore. Cada instância guarda apenas o que a diferencia.
export class Tree {
    constructor(
        private flyweight: TreeFlyweight,  // referência compartilhada (não duplicada)
        public altura: number,             // metros
        public numeroDegalhos: number,
        public larguraDoTronco: number,    // metros
        public x: number,
        public y: number
    ) {}

    // Acessores que delegam ao flyweight compartilhado
    get especie()                 { return this.flyweight.especie; }
    get textura()                 { return this.flyweight.textura; }
    get projecaoDeSombra()  { return this.flyweight.projecaoDeSombra; }

    // Bytes ocupados COM Flyweight: só os campos únicos + 1 referência
    get bytesCom(): number {
        return (
            8 +  // altura
            8 +  // numeroDegalhos
            8 +  // larguraDoTronco
            8 +  // x
            8 +  // y
            8    // referência ao flyweight (ponteiro 64-bit)
        );
    }

    // Bytes que seriam ocupados SEM Flyweight: todos os dados na própria árvore
    get bytesSem(): number {
        return this.bytesCom - 8 + this.flyweight.bytesOcupados;
        //                   ^^^   remove referência, adiciona os dados completos
    }

    descricao(): string {
        return (
            `Espécie: ${this.especie} | Textura: ${this.textura} | ` +
            `Sombra: ${this.projecaoDeSombra}m | Altura: ${this.altura.toFixed(2)}m | ` +
            `Galhos: ${this.numeroDegalhos} | Tronco: ${this.larguraDoTronco.toFixed(2)}m | ` +
            `Pos: (${this.x.toFixed(1)}, ${this.y.toFixed(1)})`
        );
    }
}
