"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Head from 'next/head';
import {
  Card,
  Row,
  Col,
  Avatar,
  Typography,
  Button,
  Space,
  Skeleton,
  Modal,
  Form,
  Input,
  message,
} from 'antd';
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  CalendarOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
  EditOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { StudentType } from '@/lib/types';

const { Title, Text } = Typography;

function StudentPage({ student }: { student: StudentType }) {
  const router = useRouter();
  
  const fullName = student ? `${student.firstName} ${student.lastName}` : 'Loading...';

  // State for the Edit Modal
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // --- Handlers ---

  const handleBack = () => {
    router.back();
  };

  const handleDelete = () => {
    Modal.confirm({
      title: 'Confirm Delete',
      content: `Are you sure you want to delete student: ${fullName}?`,
      okText: 'Delete',
      okType: 'danger',
      onOk: () => {
        // --- Local Simulation of Delete ---
        message.success(`Student ${fullName} (ID: ${student.id}) has been locally simulated for deletion.`);
        console.log(`[SIMULATION] Deleting student with ID: ${student.id}`);
        // In a real app, you would navigate AFTER a successful API call
        router.push('/students'); 
      },
    });
  };

  const handleEdit = () => {
    setIsModalVisible(true);
  };

  const handleModalSubmit = async (values: StudentType) => {
    try {
      // --- Local Simulation of Save/Edit ---
      message.success(`Student ${fullName} has been locally simulated for update.`);
      console.log('[SIMULATION] Updating student with new data:', values);
      setIsModalVisible(false);
        router.push("/students")
    } catch (error) {
      message.error('Failed to update student (Local Simulation Error)');
    }
  };

  // --- Rendering ---

  // Show Skeleton while Next.js is fetching new data on fallback='blocking'
  if (!student) {
    return (
      <Card style={{ margin: '20px' }}>
        <Head>
          <title>{fullName}</title>
        </Head>
        <Title level={2}>
          <Skeleton.Button active style={{ width: 200 }} />
        </Title>
        <Skeleton active avatar paragraph={{ rows: 6 }} />
        <Row justify="end" style={{ marginTop: 20 }}>
          <Space>
            <Skeleton.Button active />
            <Skeleton.Button active />
          </Space>
        </Row>
      </Card>
    );
  }

  return (
    <>
      <Head>
        <title>{fullName} - Student Profile</title>
      </Head>

      <div style={{ maxWidth: '800px' }}>
        {/* --- Header and Actions --- */}
        <Row justify="space-between" align="middle" style={{ marginBottom: 20 }}>
          <Button icon={<ArrowLeftOutlined />} onClick={handleBack}>
            Back
          </Button>
          <Space>
            <Button type="primary" icon={<EditOutlined />} onClick={handleEdit}>
              Edit Student
            </Button>
            <Button type="default" danger icon={<DeleteOutlined />} onClick={handleDelete}>
              Delete Student
            </Button>
          </Space>
        </Row>

        {/* --- Profile Card --- */}
        <Card>
          <Row gutter={[16, 16]}>
            {/* Left Column: Avatar and Name */}
            <Col xs={24} md={8} style={{ textAlign: 'center' }}>
              <Avatar size={100} src={student.avatar || "/"} icon={<UserOutlined />} />
              <Title level={3} style={{ marginTop: 10, marginBottom: 0 }}>
                {fullName}
              </Title>
              <Text type="secondary">Student ID: {student.id}</Text>
            </Col>

            {/* Right Column: Details */}
            <Col xs={24} md={16}>
              <Title level={4} style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: 8 }}>
                Details
              </Title>

              <Row gutter={[16, 10]} style={{ marginBottom: 10 }}>
                <Col span={12}>
                  <Text strong>
                    <MailOutlined /> Email:
                  </Text>
                  <br />
                  <Text>{student.email}</Text>
                </Col>
                <Col span={12}>
                  <Text strong>
                    <PhoneOutlined /> Phone:
                  </Text>
                  <br />
                  <Text>{student.phone}</Text>
                </Col>
              </Row>

              <Row gutter={[16, 10]} style={{ marginBottom: 10 }}>
                <Col span={12}>
                  <Text strong>
                    <CalendarOutlined /> Age:
                  </Text>
                  <br />
                  <Text>{student.age}</Text>
                </Col>
                <Col span={12}>
                  <Text strong>
                    <EnvironmentOutlined /> Address:
                  </Text>
                  <br />
                  <Text>{student.address.address}</Text>
                </Col>
              </Row>

              <Title
                level={4}
                style={{
                  marginTop: 15,
                  borderBottom: '1px solid #f0f0f0',
                  paddingBottom: 8,
                }}
              >
                Education & Employment
              </Title>

              <Row gutter={[16, 10]}>
                <Col span={12}>
                  <Text strong>
                    <GlobalOutlined /> University:
                  </Text>
                  <br />
                  <Text>{student.university}</Text>
                </Col>

                <Col span={12}>
                  <Text strong>
                    <GlobalOutlined /> Company:
                  </Text>
                  <br />
                  <Text>{student.company.name}</Text>
                </Col>
              </Row>
            </Col>
          </Row>
        </Card>

        {/* --- Edit Modal Form --- */}
        <Modal
          title={`Edit Student: ${fullName}`}
          open={isModalVisible} // Use 'open' instead of 'visible' for Antd v5+
          onCancel={() => setIsModalVisible(false)}
          okText="Save Changes"
          onOk={() => {
            form
              .validateFields()
              .then((values) => {
                // The 'values' here has the correct nested structure due to path names
                handleModalSubmit(values as StudentType);
              })
              .catch((info) => {
                console.log('Validate Failed:', info);
              });
          }}
        >
          <Form
            form={form}
            layout="vertical"
            name="edit_student_form"
            initialValues={student} // The initial values contain the nested objects
          >
            <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="email" label="Email" rules={[{ type: 'email', required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="phone" label="Phone">
              <Input />
            </Form.Item>
            {/* The getValueProps is not necessary if 'age' is a string in the initial object 
            or if the component handles number input correctly. Cleaned up for simplicity. */}
            <Form.Item name="age" label="Age" rules={[{ required: true }]}>
              <Input type="number" />
            </Form.Item>
            
            {/* 🔴 CORRECTED: Use path name for nested address object */}
            <Form.Item name={['address', 'address']} label="Address">
              <Input />
            </Form.Item>
            
            {/* 🔴 CORRECTED: Use path name for nested company object's name property */}
            <Form.Item name={['company', 'name']} label="Company Name">
              <Input />
            </Form.Item>

            <Form.Item name="university" label="University">
              <Input />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </>
  );
};

export default StudentPage;