import { Card, List } from "antd";
import { BulbOutlined } from "@ant-design/icons";

type MajorsListType = {
    majors: string[]
}

function MajorsList({ majors }: MajorsListType) {
    return (
        <Card
            title={"List of Majors"}
        >
        {
            majors.map(m => (
                <List.Item key={m}>
                    <List.Item.Meta
                        title={
                            <span 
                                onClick={() => {}} 
                                style={{ cursor: 'pointer', color: '#1890ff' }}
                            >
                                <BulbOutlined style={{ color: '#fadb14', marginRight: "0.5rem", marginBottom: "1rem" }} /> { m }
                            </span>
                        }
                    />
                </List.Item>
            ))
        }
        </Card>
    )
}

export default MajorsList
