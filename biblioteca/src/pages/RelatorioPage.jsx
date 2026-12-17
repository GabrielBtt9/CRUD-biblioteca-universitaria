import React, { useEffect, useState } from 'react';
import { Card, Table, Tag } from 'antd';
import dayjs from 'dayjs';

import { alunosDAO } from '../dao/alunosDAO';
import { emprestimosDAO } from '../dao/emprestimosDAO';
import { livrosDAO } from '../dao/livrosDAO';

export default function RelatorioPage() {
  const [linhas, setLinhas] = useState([]);

  useEffect(() => {
    const alunos = alunosDAO.listar();
    const emprestimos = emprestimosDAO.listar();
    const livros = livrosDAO.listar();

    const relatorio = alunos.map((aluno) => {
      const emps = emprestimos.filter((e) => e.alunoId === aluno.id);
      const ativos = emps.filter((e) => e.status === 'Emprestado').length;

      return {
        id: aluno.id,
        nome: aluno.nome,
        matricula: aluno.matricula,
        curso: aluno.curso,
        totalEmprestimos: emps.length,
        ativos,
        emprestimos: emps.map((e) => ({
          ...e,
          tituloLivro:
            livros.find((l) => l.id === e.livroId)?.titulo || 'Livro removido',
        })),
      };
    });

    setLinhas(relatorio);
  }, []);

  const colunas = [
    { title: 'Aluno', dataIndex: 'nome', key: 'nome' },
    { title: 'Matrícula', dataIndex: 'matricula', key: 'matricula' },
    { title: 'Curso', dataIndex: 'curso', key: 'curso' },
    {
      title: 'Emprestados (Ativos)',
      dataIndex: 'ativos',
      render: (v) => <Tag color={v > 0 ? 'orange' : 'default'}>{v}</Tag>,
    },
    {
      title: 'Total Histórico',
      dataIndex: 'totalEmprestimos',
      render: (v) => <Tag color="blue">{v}</Tag>,
    },
  ];

  return (
    <Card title="Relatório: Livros Emprestados por Aluno">
      <Table
        rowKey="id"
        columns={colunas}
        dataSource={linhas}
        pagination={{ pageSize: 10 }}
        expandable={{
          expandedRowRender: (record) => (
            <Table
              rowKey="id"
              size="small"
              pagination={false}
              dataSource={record.emprestimos}
              columns={[
                { title: 'Livro', dataIndex: 'tituloLivro' },
                {
                  title: 'Data',
                  dataIndex: 'dataEmprestimo',
                  render: (d) => (d ? dayjs(d).format('DD/MM/YYYY') : '-'),
                },
                {
                  title: 'Status',
                  dataIndex: 'status',
                  render: (s) => (
                    <Tag color={s === 'Emprestado' ? 'orange' : 'green'}>
                      {s}
                    </Tag>
                  ),
                },
              ]}
            />
          ),
          rowExpandable: (record) => record.emprestimos.length > 0,
        }}
      />
    </Card>
  );
}
