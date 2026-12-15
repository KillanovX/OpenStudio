// PANDORA (versão gratuita) - Copyright (C) 2026 Suavi
// SPDX-License-Identifier: LicenseRef-PANDORA-Gratuito
import { useEffect } from "react";

// /novo/longo: o vídeo novo começa sempre pela caixa do Início (uma porta só). O formulário que repetia
// os campos da Ideia saiu; este endereço continua valendo e leva para a caixa, já na aba Vídeo longo.
export default function NovoLongo() {
  useEffect(() => { location.replace("#/?novo=longo"); }, []);
  return <p className="texto-p" role="status">Abrindo o pedido do vídeo…</p>;
}
