import React, { useEffect, useState } from 'react';
import {
  Card,
  Form,
  Input,
  DatePicker,
  Button,
  Table,
  Space,
  Popconfirm,
  Row,
  Col,
  message,
} from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { autoresDAO } from '../dao/autoresDAO';

export default function AutoresPage() {
  const [form] = Form.useForm();
  const [autores, setAutores] = useState([]);
  const [editId, setEditId] = useState(null);

  const carregar = () => setAutores(autoresDAO.listar());
  useEffect(() => {
    carregar();
  }, []);

  const onFinish = (values) => {
    const payload = {
      nome: values.nome,
      nacionalidade: values.nacionalidade,
      dataNascimento: values.dataNascimento
        ? values.dataNascimento.format('YYYY-MM-DD')
        : '',
    };

    if (editId) {
      autoresDAO.atualizar(editId, payload);
      message.success('Autor atualizado!');
    } else {
      autoresDAO.salvar(payload);
      message.success('Autor cadastrado!');
    }
    form.resetFields();
    setEditId(null);
    carregar();
  };

  const editar = (autor) => {
    setEditId(autor.id);
    form.setFieldsValue({
      ...autor,
      dataNascimento: autor.dataNascimento ? dayjs(autor.dataNascimento) : null,
    });
  };

  const excluir = (id) => {
    autoresDAO.excluir(id);
    message.success('Autor excluído!');
    carregar();
  };

  const colunas = [
    { title: 'Nome', dataIndex: 'nome', key: 'nome' },
    {
      title: 'Nacionalidade',
      dataIndex: 'nacionalidade',
      key: 'nacionalidade',
    },
    {
      title: 'Data de Nascimento',
      dataIndex: 'dataNascimento',
      key: 'dataNascimento',
      render: (d) => (d ? dayjs(d).format('DD/MM/YYYY') : '-'),
    },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, r) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => editar(r)} />
          <Popconfirm title="Excluir autor?" onConfirm={() => excluir(r.id)}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Card title={editId ? 'Editar Autor' : 'Cadastrar Autor'}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col xs={24} sm={10}>
              <Form.Item label="Nome" name="nome" rules={[{ required: true }]}>
                <Input placeholder="Ex: Machado de Assis" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item
                label="Nacionalidade"
                name="nacionalidade"
                rules={[{ required: true }]}
              >
                <Input placeholder="Ex: Brasileira" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={6}>
              <Form.Item
                label="Data de Nascimento"
                name="dataNascimento"
                rules={[{ required: true }]}
              >
                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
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

      <Card title="Autores Cadastrados">
        <Table
          rowKey="id"
          columns={colunas}
          dataSource={autores}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 'max-content' }}
        />
      </Card>
    </Space>
  );
}
