"use client";
import React, { useEffect, useRef, useState } from 'react';
import { MajorType, StudentType } from "@/lib/types";
import { assignMajor } from "@/utils/function";
import { Space, Table, Button, Input } from "antd";
import { SearchOutlined } from '@ant-design/icons';
import Highlighter from 'react-highlight-words'; 
import type { InputRef } from 'antd';
import type { ColumnType, Key } from 'antd/es/table/interface'; // Added TableColumnsType for clarity
import type { FilterConfirmProps, ColumnFilterItem } from 'antd/es/table/interface'; // Added ColumnFilterItem
import { fetchMajorsData } from '@/lib/functions';
import { useApp } from '@/contexts/AppContext';

type DataIndex = keyof StudentType;
// Define the type alias for Ant Design's filter item structure
type MajorFilter = ColumnFilterItem; 

function StudentsTable({ students }: { students: StudentType[] }) {
    const { selectedMajor } = useApp()
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    // --- FIX 1: Correct the state type to MajorFilter[] (ColumnFilterItem[]) ---
    const [availableMajors, setAvailableMajors] = useState<MajorFilter[]>([]); 
    const searchInput = useRef<InputRef>(null);

    // ... (handleSearch, handleReset, and getColumnSearchProps functions are unchanged) ...

    const handleSearch = (
        selectedKeys: string[],
        confirm: (param?: FilterConfirmProps) => void,
        dataIndex: DataIndex,
    ) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex as string);
    };

    const handleReset = (clearFilters: () => void) => {
        clearFilters();
        setSearchText('');
    };

    const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<StudentType> => ({
        // ... (Column search props definition remains here) ...
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
            <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={`Search Name`} 
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
                    style={{ marginBottom: 8, display: 'block' }}
                />
                <Space>
                    <Button type="primary" onClick={() => handleSearch(selectedKeys as string[], confirm, dataIndex)} icon={<SearchOutlined />} size="small" style={{ width: 90 }}>Search</Button>
                    <Button onClick={() => clearFilters && handleReset(clearFilters)} size="small" style={{ width: 90 }}>Reset</Button>
                    <Button type="link" size="small" onClick={() => { close(); }}>Close</Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => (
            <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
        ),
        onFilter: (value, record) => {
            const fullName = `${record.firstName} ${record.lastName}`.toLowerCase();
            return fullName.includes((value as string).toLowerCase());
        },
        filterDropdownProps: {
            onOpenChange(open) {
                if (open) {
                    setTimeout(() => searchInput.current?.focus(), 100);
                }
            },
        },
        render: (_, record) => {
            const text = `${record.firstName} ${record.lastName}`;
            return (
                searchedColumn === dataIndex ? (
                    <Highlighter highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }} searchWords={[searchText]} autoEscape textToHighlight={text} />
                ) : (
                    <p>{text}</p>
                )
            );
        },
    });


    useEffect(() => {
        const fetchMajors = async () => {
            try {
                // Assuming fetchMajorsData() returns an array of strings (major names)
                const majorNames: string[] = await fetchMajorsData(); 
                
                // --- FIX 2: Map the string array to the required { text: string, value: string } format ---
                const filterOptions: MajorFilter[] = majorNames.map((majorName: string) => ({
                    text: majorName, // Display text
                    value: majorName, // Value to filter against
                }));

                // --- FIX 3: Set the state with the correctly mapped object array ---
                setAvailableMajors(filterOptions);
            } catch (error) {
                console.error("Failed to fetch majors data:", error);
            }
        };
        fetchMajors();
    }, []);

    const tableColums = [
        {
            title: 'Name',
            dataIndex: 'firstName',
            key: 'name',
            ...getColumnSearchProps('firstName' as DataIndex),
            render: (_: StudentType, record: StudentType) => {
                const text = `${record.firstName} ${record.lastName}`;
                if (searchedColumn === 'firstName') {
                   return getColumnSearchProps('firstName' as DataIndex).render?.(text, record, 0);
                }
                return <p>{text}</p>;
            },
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'University',
            dataIndex: 'university',
            key: 'university',
        },
        {
            title: 'Major',
            dataIndex: 'major',
            key: 'major',
            filters: availableMajors, 
            // 💡 NEW PROP: Apply default filter only when the value is available
            ...(selectedMajor && { 
                defaultFilteredValue: [selectedMajor] 
            }),
            onFilter: (value: boolean | Key, record: StudentType) => {
                const filterValue = value as string; 
                const currentMajor = assignMajor(record.id).major;
                
                return currentMajor === filterValue;
            },
            render: (_: StudentType, record: StudentType) => {
                const { major } = assignMajor(record.id)
                return (
                    <p>{ major }</p>
                )
            },
        },
        {
            title: "Action",
            render: (_: StudentType, record: StudentType) => (
                <Space>
                    <Button type="primary" href={`/students/${record.id}`}>View Details</Button>
                </Space>
            )
        }
    ];

    return (
        <div>
            <Table 
                dataSource={students} 
                columns={tableColums} 
                rowKey="id" 
                pagination={{ pageSize: 5 }}
                loading={!availableMajors.length}
            />
        </div>
    );
}

export default StudentsTable;