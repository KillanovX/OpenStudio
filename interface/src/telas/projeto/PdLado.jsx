// PANDORA (versão gratuita) - Copyright (C) 2026 Suavi
// SPDX-License-Identifier: LicenseRef-PANDORA-Gratuito
import { LayoutGroup, motion, useReducedMotionConfig } from "motion/react";
import { hrefDe } from "../../rota.js";
import { U } from "../../projeto.js";

const JEITOS = [[true, "100% automático"], [false, "Passo a passo"]];

// coluna da direita da Produção: só o jeito de produzir; a revisão e a conferência do vídeo ficam na Entrega
export default function PdLado({ id, p, ocupado, aoAuto }) {
  const reduzir = useReducedMotionConfig();
  const pend = ((p.revisao || []).find(r => r.pendencias) || {}).pendencias || [];
  const auto = !!p.automatico, anim = !!(p.entrada || {}).animado;
  return (
    <div className="pd-lado">
      <section className="cartao compacto" aria-label="Jeito de produzir">
        <div className="cartao-cab"><span className="rotulo">Jeito de produzir</span></div>
        <LayoutGroup id="pd-jeito">
          <div className="segmentos seg-anim" role="radiogroup" aria-label="Jeito de produzir">
            {JEITOS.map(([v, n]) => (
              <button key={n} type="button" role="radio" aria-checked={auto === v} className={auto === v ? "ativo" : ""}
                disabled={ocupado === "auto"} onClick={() => { if (auto !== v) aoAuto(v); }}>
                {auto === v && <motion.span layoutId="pd-jeito-pilula" className="seg-pilula" aria-hidden="true"
                  transition={reduzir ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }} />}
                {n}
              </button>
            ))}
          </div>
        </LayoutGroup>
        <p className="texto-p pd-dica" aria-live="polite">{auto ? "A Pandora segue sozinha até o fim." : anim ? "Para no roteiro; depois da voz, a animação segue sozinha." : "Você aprova cada bloco antes de seguir."}</p>
      </section>
      {pend.length > 0 && (
        <a className="cartao compacto pd-pend" href={hrefDe("/p/" + U(id) + "/entrega")} data-fn="pr_revisao_auto">
          <span className="selo selo-atraso">⚠ {pend.length} pendência{pend.length > 1 ? "s" : ""} da revisão</span>
          <span className="texto-p">Conferir na Entrega</span>
        </a>
      )}
    </div>
  );
}
