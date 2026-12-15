// PANDORA (versão gratuita) - Copyright (C) 2026 Suavi
// SPDX-License-Identifier: LicenseRef-PANDORA-Gratuito
import { motion, useReducedMotionConfig } from "motion/react";
import { Check, ListChecks, Monitor, Sparkles } from "lucide-react";
import { estaFora } from "../../dados.js";
import { hrefDe } from "../../rota.js";
import { ITEM } from "./comum.js";

const JEITOS = [[true, "100% automático", "O vídeo sai inteiro, sem parar. As pendências aparecem no fim, na Revisão, sem travar nada.", Sparkles],
  [false, "Passo a passo", "Para no roteiro, em cada bloco e antes da montagem para você conferir.", ListChecks]];

// Formato e Jeito de produzir (a chave "100% automático / Passo a passo" da tela atual)
// na versão sem Shorts o formato só tem uma opção (16:9): o cartão some, porque não há o que escolher
// "como seguir após a revisão" era a mesma chave com outro nome: saiu, o jeito de produzir já decide
export default function FormatoJeito({ auto, aoAuto, ocupado }) {
  const reduzir = useReducedMotionConfig();
  const sobe = reduzir ? undefined : { y: -2 };
  return (
    <>
      {!estaFora("shorts") && <motion.section variants={ITEM} className="cartao" aria-labelledby="t-formato">
        <div className="bloco-cab">
          <span className="bloco-ico"><Monitor className="ico" /></span>
          <div className="bloco-tit"><h3 id="t-formato">Formato</h3><p>Como o vídeo vai aparecer na tela.</p></div>
        </div>
        <div className="opcoes">
          <div className="opcao ativo">
            <span className="opcao-figura"><span className="forma f169" /></span>
            <span className="opcao-texto"><strong>16:9 · Longo</strong><span>Documentário, ensaio, história.</span></span>
            <span className="escolha"><Check className="ico" /></span>
            <span className="proj-oculto">(escolhido)</span>
          </div>
          <motion.a className="opcao" href={hrefDe("/shorts")} whileHover={sobe}>
            <span className="opcao-figura"><span className="forma f916" /></span>
            <span className="opcao-texto"><strong>9:16 · Vertical</strong><span>{estaFora("shorts") ? "Em pé, para Shorts: só na versão Pro. Abre a demonstração." : "Em pé, para Shorts: abre o estúdio de Shorts."}</span></span>
            <span className="escolha" />
          </motion.a>
        </div>
        <p className="sub-nota">O vídeo longo é sempre 16:9.</p>
      </motion.section>}

      <motion.section variants={ITEM} className="cartao" aria-labelledby="t-jeito">
        <div className="bloco-cab">
          <span className="bloco-ico"><ListChecks className="ico" /></span>
          <div className="bloco-tit"><h3 id="t-jeito">Jeito de produzir</h3><p>Quanto você quer acompanhar.</p></div>
        </div>
        <div className="opcoes" role="radiogroup" aria-labelledby="t-jeito">
          {JEITOS.map(([lig, nome, d, Ico]) => (
            <motion.button key={nome} type="button" role="radio" aria-checked={auto === lig} className={auto === lig ? "opcao ativo" : "opcao"}
              disabled={ocupado} onClick={() => aoAuto(lig)} whileHover={sobe}>
              <span className="opcao-figura"><Ico className="ico" /></span>
              <span className="opcao-texto"><strong>{nome}</strong><span>{d}</span></span>
              <span className="escolha"><Check className="ico" /></span>
            </motion.button>
          ))}
        </div>
      </motion.section>
    </>
  );
}
