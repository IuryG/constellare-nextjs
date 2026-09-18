/**
 * Aviso de peça de portfólio.
 *
 * O hotel Constellare não existe: quartos, diárias, avaliações e o endereço em
 * Nova York vieram do template de origem e servem à demonstração. Isso estava
 * só no README, que não acompanha o link — então o aviso chega aqui, antes da
 * primeira dobra.
 *
 * Mora no `TopBar`, acima do menu: o bloco sobe na rolagem até a faixa sair de
 * cena. Creme sobre o vídeo, com o dourado da marca no rótulo — a mesma paleta
 * do resto da página.
 */
export function SiteNotice() {
  return (
    <div
      role="note"
      className="relative z-10 flex flex-wrap items-center justify-center gap-x-[14px] gap-y-[4px] bg-cream px-[var(--gutter)] py-[9px] text-center"
    >
      <strong className="text-[11px] font-semibold uppercase leading-none tracking-[0.18em] text-gold">
        Peça de portfólio
      </strong>
      <span className="text-[13px] leading-[1.5] tracking-[-0.01em] text-ink">
        O hotel Constellare não existe — quartos, diárias e avaliações são
        fictícios. Esta página recria um site feito na Framer como demonstração
        de trabalho.
      </span>
    </div>
  );
}
