"use client";

import { useEffect, useRef } from "react";
import { Nav } from "@/components/sections/Nav";
import { SiteNotice } from "@/components/ui/SiteNotice";

/**
 * Cabeçalho fixo: o aviso de portfólio em cima, o menu embaixo.
 *
 * O menu acompanha a página inteira — é assim no site de referência. O aviso
 * não pode: uma faixa opaca parada no topo cobriria o conteúdo o tempo todo.
 * Então o bloco inteiro sobe junto com a rolagem **até a altura exata do
 * aviso** e para ali. O aviso sai de cena como no resto dos sites, e o menu
 * fica onde sempre esteve, a 10px do topo.
 *
 * O deslocamento é escrito direto no `style` do elemento, não em estado: um
 * `setState` por quadro de rolagem redesenharia o menu inteiro à toa.
 */
export function TopBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const notice = noticeRef.current;
    if (!bar || !notice) return;

    // A faixa quebra em mais linhas em tela estreita, então a altura é lida do
    // elemento e reavaliada quando ele muda — nada de medida fixa em CSS.
    let altura = notice.offsetHeight;

    const atualiza = () => {
      bar.style.transform = `translate3d(0, ${-Math.min(window.scrollY, altura)}px, 0)`;
    };

    const ro = new ResizeObserver(() => {
      altura = notice.offsetHeight;
      atualiza();
    });
    ro.observe(notice);
    window.addEventListener("scroll", atualiza, { passive: true });
    atualiza();

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", atualiza);
    };
  }, []);

  return (
    <div ref={barRef} className="fixed inset-x-0 top-0 z-50">
      <div ref={noticeRef}>
        <SiteNotice />
      </div>
      <Nav />
    </div>
  );
}
