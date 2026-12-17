const CHAVE = 'bib_alunos';

export const alunosDAO = {
  listar: () => JSON.parse(localStorage.getItem(CHAVE) || '[]'),
  salvar: (aluno) => {
    const lista = alunosDAO.listar();
    const novo = { ...aluno, id: Date.now().toString(36) };
    lista.push(novo);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
    return novo;
  },
  atualizar: (id, dados) => {
    const lista = alunosDAO
      .listar()
      .map((a) => (a.id === id ? { ...dados, id } : a));
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
  excluir: (id) => {
    const lista = alunosDAO.listar().filter((a) => a.id !== id);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
};
