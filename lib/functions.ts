import { StudentType } from "./types";

const MAJOR_API_URL = "https://dummyjson.com/c/796e-f628-47a3-8532"; 
const ALL_USERS_URL = 'https://dummyjson.com/users';
const SINGLE_USER_URL = (id: string | number): string => `${ALL_USERS_URL}/${id}`;

async function fetchMajorsData(): Promise<string[]> {
    try {
        const result = await fetch(MAJOR_API_URL);

        if (!result.ok) {
            console.error(`Failed to fetch majors: ${result.status} ${result.statusText}`);
            return [];
        }

        const data = await result.json();
        return data.majors || [];
    } catch (error) {
        console.error("Error fetching majors data:", error);
        return [];
    }
}

async function fetchUsers(): Promise<StudentType[]> {
    try {
        const res = await fetch(ALL_USERS_URL, { 
            // Ensures fresh data fetch (good for dynamic calls)
            cache: 'no-store' 
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch all users: ${res.status} ${res.statusText}`);
        }

        // Assuming the dummyjson structure: { users: [User, ...] }
        const data: { users: StudentType[] } = await res.json();
        return data.users || [];
    } catch (error) {
        console.error("Error fetching all users:", error);
        throw error;
    }
}

async function fetchUserById(id: string | number): Promise<StudentType | null> {
    const url = SINGLE_USER_URL(id);
    
    try {
        const res = await fetch(url);
        
        if (res.status === 404) {
            console.warn(`User with ID ${id} not found (404).`);
            return null;
        }

        if (!res.ok) {
            throw new Error(`Failed to fetch user ID ${id}: ${res.status} ${res.statusText}`);
        }

        // The API returns the User object directly
        const user = await res.json();
        return user;
        
    } catch (error) {
        console.error(`Error fetching user ID ${id}:`, error);
        return null;
    }
}


export { fetchMajorsData, fetchUsers, fetchUserById }