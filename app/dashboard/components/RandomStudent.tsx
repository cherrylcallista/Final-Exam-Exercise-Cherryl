import { Avatar, Card, Spin, Typography } from 'antd';
const { Title, Text } = Typography;
import { UserOutlined } from '@ant-design/icons';
import { StudentType } from '@/lib/types';

type RandomStudentType = {
    student: StudentType
}

function RandomStudent({ student }: RandomStudentType) {
    return (
        <>
            <Card title="Student of the Day" variant='outlined'>
                {student ? (
                    <div style={{ textAlign: 'center' }}>
                        <Avatar size={64} icon={<UserOutlined />} src={student.avatar || "/"} style={{ marginBottom: 16, backgroundColor: "white" }} />
                        <Title level={4}>{student.firstName} {student.lastName}</Title>
                        <Text type="secondary">{student.major}</Text><br />
                        <Text type="secondary">{student.email}</Text>
                    </div>
                ) : (
                    <Spin />
                )}
            </Card>
        </>
    )
}

export default RandomStudent
