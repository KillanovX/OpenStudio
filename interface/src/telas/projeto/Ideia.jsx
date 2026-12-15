// PANDORA (versão gratuita) - Copyright (C) 2026 Suavi
// SPDX-License-Identifier: LicenseRef-PANDORA-Gratuito
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useAvisar } from "../../casco/avisos.jsx";
import Projeto from "../../casco/Projeto.jsx";
import { hrefDe, useRota } from "../../rota.js";
import { U, configurar, useProjeto } from "../../projeto.js";
import CamposIdeia from "./CamposIdeia.jsx";
import FormatoJeito from "./FormatoJeito.jsx";
import { Miolo as MioloReferencia } from "./Referencia.jsx";
import { Miolo as MioloTamanho } from "./Tamanho.jsx";
import { Miolo as MioloMotion } from "./Motion.jsx";
import { Miolo as MioloMaterial } from "./Material.jsx";
import { MAT, refsCheias, useNomesEstilo } from "./comum.js";
import { canaisDe, lerPedido, mudarAutomatico, valoresDe } from "./dados.js";
import "../../estilo/projeto.css";
import "../../estilo/projeto-plano.css";

// o plano do vídeo numa tela só: a ideia, o tamanho e o jeito à mostra; referências, motion e material dobrados,
// cada um já com o padrão. Os endereços antigos (/referencia, /tamanho, /motion, /material) abrem esta tela na parte deles.
const PARTES = ["referencia", "tamanho", "motion", "material"];

function Dobra({ k, aberta, titulo, resumo, children }) {
  return (
    <details className="plano-dobra" id={"plano-" + k} open={aberta || undefined}>
      <summary>
        <span className="plano-dobra-tit">{titulo}</span>
        <span className="plano-dobra-resumo">{resumo}</span>
        <ChevronDown className="ico ico-p plano-dobra-seta" aria-hidden="true" />
      </summary>
      <div className="plano-dobra-corpo">{children}</div>
    </details>
  );
}

export default function Ideia({ params, config, fila, ir }) {
  const id = params.id;
  const { p, erro, recarregar } = useProjeto(id);
  const avisar = useAvisar();
  const nomes = useNomesEstilo(!!p);
  const { caminho } = useRota();
  const parte = PARTES.find(k => caminho.endsWith("/" + k)) || "";
  const [v, setV] = useState(null);
  const [pedido, setPedido] = useState("");
  const [ocupado, setOcupado] = useState("");
  const rolou = useRef("");

  useEffect(() => { setV(null); }, [id]);
  useEffect(() => {
    let vivo = true;
    lerPedido(id).then(t => { if (vivo) setPedido(t); }).catch(() => { if (vivo) setPedido(""); });
    return () => { vivo = false; };
  }, [id]);
  // endereço de uma parte (/motion…): abre a dobra dela e rola até lá, uma vez por endereço
  useEffect(() => {
    if (!p || !parte || rolou.current === caminho) return;
    rolou.current = caminho;
    setTimeout(() => {
      const el = document.getElementById("plano-" + parte);
      if (!el) return;
      if (el.tagName === "DETAILS") el.open = true;
      el.scrollIntoView({ block: "start" });
    }, 120);
  }, [p, parte, caminho]);

  if (!p) {
    return erro ? (
      <div className="novo-col proj-col"><div className="cartao proj-erro" role="alert">
        <p>Não deu para abrir o projeto: {erro}</p>
        <button type="button" className="bt" onClick={recarregar}>Tentar de novo</button>
      </div></div>
    ) : <div className="novo-col proj-col"><p className="texto-2" role="status">Carregando o projeto…</p></div>;
  }

  const e = p.entrada || {};
  const vals = v || valoresDe(e);
  const mudar = (k, valor) => setV(x => ({ ...(x || valoresDe(e)), [k]: valor }));

  async function sair(k, valor) {
    const val = String(valor === undefined ? vals[k] : valor).trim();
    const antes = k === "idioma" ? (e.idioma || "Português (Brasil)") : (e[k] || "");
    if (val === antes) return;
    if (k === "titulo" && !val) { mudar("titulo", e.titulo || ""); avisar("O tema não pode ficar vazio.", "erro"); return; }
    setOcupado(k);
    try { await configurar(id, { [k]: val }); avisar("Salvo no projeto."); await recarregar(); }
    catch (er) { avisar(er.message, "erro"); }
    finally { setOcupado(""); }
  }

  async function escolherTipo(t) {
    setOcupado("tipo");
    try { await configurar(id, { tipo_video: t }); avisar("Material e câmera no padrão do tipo. Dá para mudar cada um."); await recarregar(); }
    catch (er) { avisar(er.message, "erro"); }
    finally { setOcupado(""); }
  }

  async function escolherAuto(lig) {
    if (lig === !!p.automatico) return;
    setOcupado("auto");
    try {
      const r = await mudarAutomatico(id, lig);
      avisar(lig ? (r.seguiu ? "100% automático: a produção seguiu sozinha." : "100% automático: vale a partir da próxima parada.")
        : "Passo a passo: para no roteiro, em cada bloco e antes da montagem.");
      await recarregar();
      if (fila && fila.recarregar) fila.recarregar();
    } catch (er) { avisar(er.message, "erro"); }
    finally { setOcupado(""); }
  }

  const n = refsCheias(e).length, m = e.motion || {}, t = (e.ritmo || {}).tipos;
  const resumo = {
    referencia: e.sem_referencias ? "sem referências" : n ? `${n} de 3 anexada${n > 1 ? "s" : ""}` : "nenhuma · opcional",
    motion: m.estilo ? nomes[m.estilo] || "estilo escolhido" : "a Pandora escolhe",
    material: t ? MAT.filter(([k]) => t[k]).map(([k, nome]) => `${t[k]}% ${nome.toLowerCase()}`).join(" · ") : "padrão do estúdio",
  };
  const kit = { p, id, recarregar, ir, embutido: true };

  return (
    <Projeto p={p} id={id} etapa="ideia" recarregar={recarregar}>
      {erro && (
        <div className="proj-aviso erro" role="alert">
          <p>Não deu para reler o projeto: {erro}</p>
          <button type="button" className="bt bt-pequeno" onClick={recarregar}>Tentar de novo</button>
        </div>
      )}
      <div className="plano-unico">
        <section className="cartao" aria-labelledby="t-ideia">
          <CamposIdeia v={vals} mudar={mudar} sair={sair} canais={canaisDe(config && config.dados, e.canal)} canaisErro={config && config.erro}
            aoTentarCanais={() => config && config.recarregar && config.recarregar()}
            tipo={e.tipo_video || ""} aoTipo={escolherTipo} ocupado={ocupado} pedido={pedido} dobrar />
        </section>

        <div id="plano-tamanho"><MioloTamanho {...kit} /></div>

        <FormatoJeito auto={!!p.automatico} aoAuto={escolherAuto} ocupado={ocupado === "auto"} />

        <div className="plano-ajustar">
          <h2 className="titulo-secao">Ajustar o plano</h2>
          <p className="texto-p">Opcional. Tudo já vem no padrão do estúdio; abra só o que quiser mudar.</p>
        </div>
        <Dobra k="referencia" aberta={parte === "referencia"} titulo="Roteiros de referência" resumo={resumo.referencia}>
          <MioloReferencia {...kit} />
        </Dobra>
        {!e.animado && (
          <Dobra k="motion" aberta={parte === "motion"} titulo="Motion e câmera" resumo={resumo.motion}>
            <MioloMotion {...kit} />
          </Dobra>
        )}
        {!e.animado && (
          <Dobra k="material" aberta={parte === "material"} titulo="De que é feita cada cena" resumo={resumo.material}>
            <MioloMaterial {...kit} />
          </Dobra>
        )}

        <footer className="pp-rodape plano-pe">
          <span className="texto-p">Cada escolha grava sozinha no projeto.</span>
          <a className="bt bt-principal" href={hrefDe("/p/" + U(id) + "/roteiro")}>Ir para o roteiro<ArrowRight className="ico ico-p" /></a>
        </footer>
      </div>
    </Projeto>
  );
}
