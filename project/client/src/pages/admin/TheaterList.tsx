import { Button, message, Table } from "antd";
import type { Theatre } from "../../models/theatre.model";
import { useEffect, useState } from "react";
import { getAllTheatreAdmin, updateTheatre } from "../../apiCalls/theatreCalls";

function TheaterList() {
  const [theatreList, setTheatreList] = useState<Theatre[]>([]);

  const handleStatusChange = async(data: Theatre) => {
    let values = {...data, theatreId: data._id, isActive: !data.isActive};
    const res = await updateTheatre(values);
    console.log("response", res);
    if(res.success) {
      message.success(res.message);
      getTheatreData();
    }


  }

  const getTheatreData = async() => {
    try {
      const response = await getAllTheatreAdmin();
      if(response && response.data) {
        setTheatreList(response.data)
      }
    } catch (error) {
      
    }
  }

  const tableList = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Owner',
      dataIndex: 'owner',
      // render: (text, data:Theatre) => {
      //   return data.owner && data.owner?.name;
      // }
    },
    {
      title: 'Phone Number',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: 'Status',
      dataIndex: 'status',
      render: (_status:unknown, data: Theatre) => {
        if (data.isActive) {
          return 'Approved'
        } else {
          return 'Pending/ Blocked'
        }
      }
    },
    {
      title: 'Action',
      dataIndex: 'action',
      render: (_text:unknown, data: Theatre) => {
        return (
          <div className='d-flex align-items-center gap-10'>
            {data.isActive ? <Button onClick={() => handleStatusChange(data)}>Block</Button> : <Button onClick={() => handleStatusChange(data)}>Approve</Button>}
          </div>
        )
      }
    },
  ];

  useEffect(() => {
    getTheatreData()
  }, [])
  return (
    <Table columns={tableList} dataSource={theatreList} rowKey="_id" />
  )
}

export default TheaterList