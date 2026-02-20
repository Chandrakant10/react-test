import React, { useState, useRef } from 'react';
import { DataTable } from "primereact/datatable";
import { Column } from 'primereact/column';

const AddTodo = ({ addTodo }) => {

    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [coupondata, setCouponData] = useState({

        couponCode: " ",
        couponType: { name: '', id: 0 },
        couponValue: 0,
        couponLimit: 0,
        minPurchaseValue: 0,
        maxDiscount: 0
    });

    const op = useRef(null);

    // Pagination state
    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(5);
    const [searchQuery, setSearchQuery] = useState("");

    // Handle page change
    const onPageTableChange = (event) => {
        setFirst(event.first);
        setRows(event.rows);
    };
    const data = [
        { id: 1, name: 'John Doe', age: 28, country: 'USA' },
        { id: 2, name: 'Jane Smith', age: 34, country: 'Canada' },
        { id: 3, name: 'Michael Brown', age: 22, country: 'UK' },
        { id: 4, name: 'Emily Davis', age: 41, country: 'Australia' },
        { id: 5, name: 'Chris Johnson', age: 29, country: 'USA' },
      ];

    const submit = (e) => {
        e.preventDefault();
        if (!title || !desc) {
            alert("Title or discriptioncannot be black");
        }
        else {
            addTodo(title, desc);
            setTitle("");
            setDesc("");
        }
    }
    return (
        <div className="container my-3">
            <h3>Add a Todo</h3>
            <h1>Coupon</h1>
            <form onSubmit={submit}>
                <div>
                    <label htmlFor="title" className="form-label">Todo Title</label>
                    <input type="text" value={title} onChange={(e) => { setTitle(e.target.value) }} className="form-control" id="title" aria-describedby="emailHelp" />
                </div>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Todo Discription</label>
                    <input type="text" value={desc} onChange={(e) => { setDesc(e.target.value) }} className="form-control" id="desc" />
                </div>
                <button type="submit" className="btn btn-sm  btn-success">Add Todo</button>

                <input
                    type="text"
                    placeholder="Search coupons ..."
                    className="p-2 border rounded-md w-1/3"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                    // onClick={() => {
                    //     setServicesShow(true);
                    //     setId("");
                    // }}
                    className="custmBtn red radiusFull mb-2 m-4 "
                >
                    <i className="pi pi-user-plus text-xs "></i>
                    <span className="pl-2 text-xs">Add New Coupon </span>
                </button>
                <DataTable
                    value={data}
                    className="custTable tableCust custCheckBox mx-auto py-2 mr-3"
                    scrollable
                    responsiveLayout="scroll"
                    paginator
                    paginatorTemplate="CurrentPageReport RowsPerPageDropdown PrevPageLink PageLinks NextPageLink"
                    currentPageReportTemplate={`Page ${first / rows + 1
                        } of ${Math.ceil(data?.length / rows)}`}
                    rows={rows}
                    totalRecords={data?.length}
                    rowsPerPageOptions={[5, 10, 20]}
                    onPage={onPageTableChange}
                    first={first}
                    dataKey="id"
                >
                <Column field="id" header="ID" />
        <Column field="name" header="Name" />
        <Column field="age" header="Age" />
        <Column field="country" header="Country" />
                </DataTable>
            </form>
        </div>
    )
}

export default AddTodo