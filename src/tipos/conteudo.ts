export interface Experiencia {
  empresa: string;
  cargo: string;
  periodo: string;
  contexto: string;
  atividades: string[];
}

export interface GrupoCompetencias {
  categoria: string;
  itens: string[];
}

export interface Formacao {
  titulo: string;
  instituicao: string;
  ano: string;
}

export interface Projeto {
  titulo: string;
  descricao: string;
  imagem: string;
  site: string;
}

export interface Secao {
  id: string;
  rotulo: string;
}
