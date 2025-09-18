import { Card, Button, Modal, Form, Input } from "antd";
import { Flex } from "antd";
import {
  EditOutlined,
  HeartOutlined,
  HeartFilled,
  MailOutlined,
  GlobalOutlined,
  DeleteFilled,
  PhoneOutlined,
} from "@ant-design/icons";
import { useState } from "react";
const { Meta } = Card;

const UserCard = ({ user, deleteUser }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [website, setWebsite] = useState(user.website);

  const [formName, setFormName] = useState(user.name);
  const [formEmail, setFormEmail] = useState(user.email);
  const [formPhone, setFormPhone] = useState(user.phone);
  const [formWebsite, setFormWebsite] = useState(user.website);

  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  const deleteCard = (id) => {
    deleteUser(id);
  };

  const openModal = () => {
    setFormName(name);
    setFormEmail(email);
    setFormPhone(phone);
    setFormWebsite(website);
    setIsModalOpen(true);
  };

  const handleSave = () => {
    setName(formName);
    setEmail(formEmail);
    setPhone(formPhone);
    setWebsite(formWebsite);
    setIsModalOpen(false);
  };

  return (
    <>
      <Card
        cover={
          <img
            alt={user.username}
            src={avatarUrl}
            style={{ width: "100%", height: "200px", backgroundColor: "#D3D3D3" }}
          />
        }
        actions={[
          <Flex justify="space-around">
            <Button type="link" onClick={() => setIsLiked(!isLiked)}>
              {isLiked ? <HeartFilled key="liked" /> : <HeartOutlined key="like" />}
            </Button>
            <Button type="link" onClick={openModal}>
              <EditOutlined key="edit" />
            </Button>
            <Button type="link" onClick={() => deleteCard(user.id)}>
              <DeleteFilled key="delete" />
            </Button>
          </Flex>,
        ]}
      >
        <Flex gap="middle" vertical>
          <Meta title={name} />

          <Flex gap="small">
            <MailOutlined />
            <Meta description={email} />
          </Flex>

          <Flex gap="small">
            <PhoneOutlined />
            <Meta description={phone} />
          </Flex>

          <Flex gap="small">
            <GlobalOutlined />
            <Flex align="center" style={{ color: "grey" }}>
              http://
              <Meta description={website} />
            </Flex>
          </Flex>
        </Flex>
      </Card>

      <Modal
        title="Edit User"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form layout="vertical">
          <Form.Item label="Name*">
            <Input value={formName} onChange={(e) => setFormName(e.target.value)} />
          </Form.Item>
          <Form.Item label="Email*">
            <Input value={formEmail} onChange={(e) => setFormEmail(e.target.value)} />
          </Form.Item>
          <Form.Item label="Phone*">
            <Input value={formPhone} onChange={(e) => setFormPhone(e.target.value)} />
          </Form.Item>
          <Form.Item label="Website*">
            <Input value={formWebsite} onChange={(e) => setFormWebsite(e.target.value)} />
          </Form.Item>
          <Button type="primary" onClick={handleSave}>
            Save
          </Button>
        </Form>
      </Modal>
    </>
  );
};

export default UserCard;
