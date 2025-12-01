import DashboardLayout from "./components/DashboardLayout";
import { fetchMajorsData, fetchUsers } from "@/lib/functions"

export default async function StudentsDashboardPage() {
    const majorsData = await fetchMajorsData();
    const students = await fetchUsers()
    
    return (
        <DashboardLayout 
            majors={majorsData} 
            students={students} 
        />
    );
}