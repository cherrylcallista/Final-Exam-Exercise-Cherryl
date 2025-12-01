import { Card, Spin, Typography } from 'antd'

type TotalStudentsType = {
    totalStudents: number
}

function TotalStudents({ totalStudents }: TotalStudentsType) {
    return (
        <>
            <Card title="Total Students" variant='outlined'>
                {totalStudents ? (
                    <div>
                        <Typography.Text><span className="font-bold text-blue-600 text-2xl">{ totalStudents }</span></Typography.Text>
                    </div>
                ) : (
                    <Spin />
                )}
            </Card>
        </>
    )
}

export default TotalStudents
