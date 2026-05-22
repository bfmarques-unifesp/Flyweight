import { Tree, TreeFlyweightFactory } from './Classes';
// especies - textura - sombra, representa estado imutavel das arvores
const ESPECIES = [
    { especie: 'Carvalho',  textura: 'textura_carvalho.png',  sombra: 15 },
    { especie: 'Pinheiro',  textura: 'textura_pinheiro.png',  sombra: 8  },
    { especie: 'Bordo',     textura: 'textura_bordo.png',     sombra: 12 },
    { especie: 'Salgueiro', textura: 'textura_salgueiro.png', sombra: 10 },
    { especie: 'Eucalipto', textura: 'textura_eucalipto.png', sombra: 6  },
];

function criarFloresta(factory: TreeFlyweightFactory, quantidade: number): Tree[] {
    const floresta: Tree[] = [];

    for (let i = 0; i < quantidade; i++) {
        const esp = ESPECIES[i % ESPECIES.length];
        const fw  = factory.getFlyweight(esp.especie, esp.textura, esp.sombra);

        floresta.push(new Tree(
            fw,
            5  + Math.random() * 20,              // altura: 5–25 m
            Math.floor(20 + Math.random() * 80),  // galhos: 20–100
            0.1 + Math.random() * 0.9,            // tronco: 0.1–1.0 m
            Math.random() * 1000,                 // x
            Math.random() * 1000,                 // y
        ));
    }

    return floresta;
}

function fmt(bytes: number): string {
    if (bytes < 1_024)        return `${bytes} bytes`;
    if (bytes < 1_048_576)    return `${(bytes / 1_024).toFixed(2)} KB`;
    return                           `${(bytes / 1_048_576).toFixed(2)} MB`;
}

function sep(char = '─', n = 58): string { return char.repeat(n); }

// ─────────────────────────────────────────────────────────────────────────────

function main() {
    const QUANTIDADE = 10_000;
    const factory = new TreeFlyweightFactory();

    console.log('\n' + sep('═'));
    console.log('  SIMULAÇÃO DE FLORESTA — PADRÃO FLYWEIGHT');
    console.log(sep('═'));

    console.log(`\nCriando floresta com ${QUANTIDADE.toLocaleString('pt-BR')} árvores...\n`);
    const floresta = criarFloresta(factory, QUANTIDADE);

    // ── Exemplo de árvore ──────────────────────────────────────────────────
    console.log('\n' + sep());
    console.log('  EXEMPLO DE ÁRVORE');
    console.log(sep());
    console.log('  ' + floresta[0].descricao());

    // ── Custo por árvore ───────────────────────────────────────────────────
    const bytesPorArvore_com  = floresta[0].bytesCom;
    const bytesPorArvore_sem  = floresta[0].bytesSem;

    console.log('\n' + sep());
    console.log('  CUSTO POR ÁRVORE');
    console.log(sep());
    console.log(`  COM Flyweight : ${bytesPorArvore_com} bytes  (campos únicos + 1 referência)`);
    console.log(`  SEM Flyweight : ${bytesPorArvore_sem} bytes  (todos os dados duplicados)`);

    // ── Custo total ────────────────────────────────────────────────────────
    const bytesFlyweights = factory.bytesTotais;
    const totalCom = floresta.length * bytesPorArvore_com + bytesFlyweights;
    const totalSem = floresta.length * bytesPorArvore_sem;
    const economia  = totalSem - totalCom;
    const percentual = ((economia / totalSem) * 100).toFixed(1);

    console.log('\n' + sep());
    console.log('  CUSTO TOTAL DA FLORESTA');
    console.log(sep());
    console.log(`  COM Flyweight : ${fmt(totalCom)}`);
    console.log(`    ├─ ${QUANTIDADE.toLocaleString('pt-BR')} árvores × ${bytesPorArvore_com} bytes = ${fmt(floresta.length * bytesPorArvore_com)}`);
    console.log(`    └─ ${factory.totalFlyweights} flyweights compartilhados       = ${fmt(bytesFlyweights)}`);
    console.log(`  SEM Flyweight : ${fmt(totalSem)}`);
    console.log(`    └─ ${QUANTIDADE.toLocaleString('pt-BR')} árvores × ${bytesPorArvore_sem} bytes = ${fmt(totalSem)}`);

    // ── Comparação ─────────────────────────────────────────────────────────
    console.log('\n' + sep());
    console.log('  COMPARAÇÃO');
    console.log(sep());
    console.log(`  Flyweights criados   : ${factory.totalFlyweights} (1 por espécie, independente de quantas árvores)`);
    console.log(`  Economia de memória  : ${fmt(economia)} (${percentual}% menos)`);
    console.log(`  Árvores na floresta  : ${QUANTIDADE.toLocaleString('pt-BR')}`);
    console.log('\n' + sep('═') + '\n');
}

main();
