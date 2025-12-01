import { fetchUsers } from "@/lib/functions"
import StudentsTable from "./StudentsTable"

async function page() {
    const students = await fetchUsers()
    return (
        <div>
            <StudentsTable students={students} />
        </div>
    )
}

export default page
