"use client";
import { useEffect, useState } from 'react';
import { MajorsList, RandomStudent, TotalStudents } from "./exportComponent";
import { StudentType } from '@/lib/types';
import { assignMajor } from '@/utils/function';

type DashboardLayoutType = {
    majors: string[],
    students: StudentType[]
}

function DashboardLayout({ majors, students }: DashboardLayoutType) {
    const [ randomStudent, setRandomStudent ] = useState<StudentType>({
        id: 0,
        firstName: "",
        lastName: "",
        email: "",
        university: "",
        majorId: 0,
        major: "",
        phone: "",
        age: 0,
        address: {
            address: ""
        },
        company: {
            name: ""
        },
        avatar: "",
    })

    async function fetchRandomStudent() {
        const totalRes = await fetch('https://dummyjson.com/users?limit=0');
        const totalData = await totalRes.json();
        const total = totalData.total;

        const randomId = Math.floor(Math.random() * total) + 1;

        const studentRes = await fetch(`https://dummyjson.com/users/${randomId}`);
        const dummyUser = await studentRes.json();
        
        const major = assignMajor(dummyUser.id);
        const student: StudentType = {
            id: dummyUser.id,
            firstName: dummyUser.firstName,
            lastName: dummyUser.lastName,
            email: dummyUser.email,
            university: dummyUser.university,
            avatar: dummyUser.image,
            major: major.major,
            majorId: major.majorId,
            phone: dummyUser.phone,
            age: dummyUser.age,
            address: dummyUser.address,
            company: dummyUser.company
        };
        
        setRandomStudent(student)
    }

    useEffect(() => {
        fetchRandomStudent()
    }, [])
        
    return (
        <div className="grid grid-cols-3 gap-8">
            <TotalStudents totalStudents={students.length} />
            <RandomStudent student={randomStudent} />
            <MajorsList majors={majors} />
        </div>
    )
}

export default DashboardLayout
