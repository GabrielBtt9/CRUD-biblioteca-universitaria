import React, { useEffect, useState } from 'react';
import {
  Card,
  Form,
  Input,
  InputNumber,
  Select,
  Button,
  Table,
  Space,
  Popconfirm,
  Row,
  Col,
  message,
} from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { livrosDAO } from '../dao/livrosDAO';
import { autoresDAO } from '../dao/autoresDAO';

export default function LivrosPage() {
  const [form] = Form.useForm();
  const [livros, setLivros] = useState([]);
  const [autores, setAutores] = useState([]);
  const [editId, setEditId] = useState(null);

  const carregar = () => {
    setLivros(livrosDAO.listar());
    setAutores(autoresDAO.listar());
  };
  useEffect(() => {
    carregar();
  }, []);

  const onFinish = (values) => {
    if (editId) {
      livrosDAO.atualizar(editId, values);
      message.success('Livro atualizado!');
    } else {
      livrosDAO.salvar(values);
      message.success('Livro cadastrado!');
    }
    form.resetFields();
    setEditId(null);
    carregar();
  };

  const editar = (livro) => {
    setEditId(livro.id);
    form.setFieldsValue(livro);
  };

  const excluir = (id) => {
    livrosDAO.excluir(id);
    message.success('Livro excluído!');
    carregar();
  };

  const nomeAutor = (id) =>
    autores.find((a) => a.id === id)?.nome || 'Autor removido';

  const colunas = [
    { title: 'Título', dataIndex: 'titulo', key: 'titulo' },
    { title: 'Ano', dataIndex: 'ano', key: 'ano' },
    { title: 'ISBN', dataIndex: 'isbn', key: 'isbn' },
    { title: 'Categoria', dataIndex: 'categoria', key: 'categoria' },
    {
      title: 'Autor',
      dataIndex: 'autorId',
      key: 'autorId',
      render: (id) => nomeAutor(id),
    },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, r) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => editar(r)} />
          <Popconfirm title="Excluir livro?" onConfirm={() => excluir(r.id)}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Card title={editId ? 'Editar Livro' : 'Cadastrar Livro'}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Título"
                name="titulo"
                rules={[{ required: true }]}
              >
                <Input placeholder="Ex: Dom Casmurro" />
              </Form.Item>
            </Col>
            <Col xs={12} sm={4}>
              <Form.Item label="Ano" name="ano" rules={[{ required: true }]}>
                <InputNumber min={1000} max={2100} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col xs={12} sm={8}>
              <Form.Item label="ISBN" name="isbn" rules={[{ required: true }]}>
                <Input placeholder="978-85-359-0277-8" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={10}>
              <Form.Item
                label="Categoria"
                name="categoria"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Selecione"
                  options={[
                    { value: 'Computação', label: 'Computação' },
                    { value: 'Literatura', label: 'Literatura' },
                    { value: 'Engenharia', label: 'Engenharia' },
                    { value: 'Ciências', label: 'Ciências' },
                    { value: 'Outros', label: 'Outros' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={14}>
              <Form.Item
                label="Autor"
                name="autorId"
                rules={[{ required: true, message: 'Selecione um autor' }]}
              >
                <Select
                  placeholder="Selecione o autor"
                  options={autores.map((a) => ({ value: a.id, label: a.nome }))}
                />
              </Form.Item>
            </Col>
          </Row>
          <Space>
            <Button type="primary" htmlType="submit">
              {editId ? 'Salvar Alterações' : 'Cadastrar'}
            </Button>
            {editId && (
              <Button
                onClick={() => {
                  setEditId(null);
                  form.resetFields();
                }}
              >
                Cancelar
              </Button>
            )}
          </Space>
        </Form>
      </Card>

      <Card title="Livros Cadastrados">
        <Table
          rowKey="id"
          columns={colunas}
          dataSource={livros}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 'max-content' }}
        />
      </Card>
    </Space>
  );
}
