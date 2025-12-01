import { notFound } from 'next/navigation'
import StudentPage from './StudentPage'
import { fetchUserById } from '@/lib/functions'

async function page({ params }: { params: { id: string } }) {
    const { id } = await params
    if (!id) notFound()

    const student = await fetchUserById(id)
    if (!student) notFound()

    return (
        <StudentPage student={student} />
    )
}

export default page
