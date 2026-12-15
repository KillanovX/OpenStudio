// PANDORA (versão gratuita) - Copyright (C) 2026 Suavi
// SPDX-License-Identifier: LicenseRef-PANDORA-Gratuito
import { motion, useReducedMotionConfig } from "motion/react";
import { Check, X } from "lucide-react";
import { CASCATA, ITEM, seg } from "./comum.js";
import { NOME_PROD, PROD, andamento, etapaDe, prodDe } from "./dadosProducao.js";
import { Chave } from "./PdPecas.jsx";

const ESTADO = { ok: "feito", falhou: "falhou", rodando: "agora" };
const LINHA = { ok: "feita", falhou: "falhou", rodando: "rodando" };

export default function PdEtapas({ id, p, B, legOn, ocupado, aoLegenda }) {
  const reduzir = useReducedMotionConfig();
  const { txt, frac } = andamento(p, B);
  const lista = prodDe(p), anim = lista !== PROD;
  const feitas = lista.filter(e => etapaDe(p, e).status === "ok").length;
  return (
    <section className="cartao compacto" aria-label="Etapas da produção">
      <div className="cartao-cab">
        <span className="rotulo">Etapas</span>
        <span className="texto-p">{feitas} de {lista.length}</span>
      </div>
      <motion.ol className="pd-etapas" variants={CASCATA} initial={reduzir ? false : "hidden"} animate="show">
        {lista.map(e => {
          const x = etapaDe(p, e), s = x.status;
          return (
            <motion.li key={e} variants={ITEM} className={"pd-etapa " + (LINHA[s] || "esperando")} aria-current={s === "rodando" ? "step" : undefined}>
              <span className={"pd-estado " + (ESTADO[s] || "espera")}>
                {s === "ok" ? <Check className="ico" /> : s === "falhou" ? <X className="ico" /> : s === "rodando" ? <span className="ponto lilas" /> : null}
              </span>
              <span className="pd-etapa-nome">{NOME_PROD[e]}</span>
              <span className="pd-etapa-tempo">
                {s === "ok" ? (x.segundos ? seg(x.segundos) : "pronto") : s === "rodando" ? "em andamento" : s === "falhou" ? "parou" : "falta"}
              </span>
              {e === "legenda" && (
                <span className="pd-etapa-sub pd-etapa-chave">
                  <span>{legOn ? "Legendas ligadas" : "Legendas desligadas"}</span>
                  <Chave data-fn="pr_legendas" ligado={legOn} rotulo="Ligar ou desligar as legendas" disabled={ocupado === "legenda"} aoMudar={aoLegenda} />
                </span>
              )}
            </motion.li>
          );
        })}
      </motion.ol>
      <div className="pd-etapas-pe">
        <p role="status" aria-live="polite" data-fn="atraso_por_tipo_de_etapa">{txt}</p>
        <div className="progresso"><span style={{ "--p": (frac * 100).toFixed(1) + "%" }} /></div>
      </div>
    </section>
  );
}
