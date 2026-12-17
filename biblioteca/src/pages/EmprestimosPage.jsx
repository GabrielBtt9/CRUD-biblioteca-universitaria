import React, { useEffect, useState } from 'react';
import {
  Card,
  Form,
  Select,
  DatePicker,
  Button,
  Table,
  Space,
  Popconfirm,
  Row,
  Col,
  message,
  Tag,
} from 'antd';
import { DeleteOutlined, CheckOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

import { emprestimosDAO } from '../dao/emprestimosDAO';
import { alunosDAO } from '../dao/alunosDAO';
import { livrosDAO } from '../dao/livrosDAO';

export default function EmprestimosPage() {
  const [form] = Form.useForm();
  const [emprestimos, setEmprestimos] = useState([]);
  const [alunos, setAlunos] = useState([]);
  const [livros, setLivros] = useState([]);

  const carregar = () => {
    setEmprestimos(emprestimosDAO.listar());
    setAlunos(alunosDAO.listar());
    setLivros(livrosDAO.listar());
  };
  useEffect(() => {
    carregar();
  }, []);

  const onFinish = (values) => {
    emprestimosDAO.salvar({
      alunoId: values.alunoId,
      livroId: values.livroId,
      dataEmprestimo: values.dataEmprestimo
        ? values.dataEmprestimo.format('YYYY-MM-DD')
        : dayjs().format('YYYY-MM-DD'),
      status: 'Emprestado',
    });
    message.success('Empréstimo registrado!');
    form.resetFields();
    carregar();
  };

  const devolver = (registro) => {
    emprestimosDAO.atualizar(registro.id, { ...registro, status: 'Devolvido' });
    message.success('Livro devolvido!');
    carregar();
  };

  const excluir = (id) => {
    emprestimosDAO.excluir(id);
    message.success('Empréstimo excluído!');
    carregar();
  };

  const nomeAluno = (id) =>
    alunos.find((a) => a.id === id)?.nome || 'Aluno removido';
  const tituloLivro = (id) =>
    livros.find((l) => l.id === id)?.titulo || 'Livro removido';

  const colunas = [
    { title: 'Aluno', dataIndex: 'alunoId', render: (id) => nomeAluno(id) },
    { title: 'Livro', dataIndex: 'livroId', render: (id) => tituloLivro(id) },
    {
      title: 'Data',
      dataIndex: 'dataEmprestimo',
      render: (d) => (d ? dayjs(d).format('DD/MM/YYYY') : '-'),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      render: (s) => (
        <Tag color={s === 'Emprestado' ? 'orange' : 'green'}>{s}</Tag>
      ),
    },
    {
      title: 'Ações',
      render: (_, r) => (
        <Space>
          {r.status === 'Emprestado' && (
            <Button
              icon={<CheckOutlined />}
              onClick={() => devolver(r)}
              title="Devolver"
            />
          )}
          <Popconfirm
            title="Excluir empréstimo?"
            onConfirm={() => excluir(r.id)}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Card title="Registrar Empréstimo">
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ dataEmprestimo: dayjs() }}
        >
          <Row gutter={16}>
            <Col xs={24} sm={9}>
              <Form.Item
                label="Aluno"
                name="alunoId"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Selecione o aluno"
                  options={alunos.map((a) => ({ value: a.id, label: a.nome }))}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={9}>
              <Form.Item
                label="Livro"
                name="livroId"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Selecione o livro"
                  options={livros.map((l) => ({
                    value: l.id,
                    label: l.titulo,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={6}>
              <Form.Item
                label="Data"
                name="dataEmprestimo"
                rules={[{ required: true }]}
              >
                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
          </Row>
          <Button type="primary" htmlType="submit">
            Registrar Empréstimo
          </Button>
        </Form>
      </Card>

      <Card title="Empréstimos Registrados">
        <Table
          rowKey="id"
          columns={colunas}
          dataSource={emprestimos}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 'max-content' }}
        />
      </Card>
    </Space>
  );
}
