import React from 'react';
import 'antd/dist/reset.css';
import { Table } from 'antd';

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Class',
    dataIndex: 'class',
    key: 'class',
  },
  {
    title: 'Score',
    dataIndex: 'score',
    key: 'score',
    sorter: (a, b) => a.score - b.score,
  },
];

const dataSource = [
  { key: '1', name: 'Alyssia', class: '11', score: 88 },
  { key: '2', name: 'Frederico', class: '11', score: 24 },
  { key: '3', name: 'Jessica', class: '11', score: 75 },
  { key: '4', name: 'Slyvia', class: '11', score: 81 },
  { key: '5', name: 'Valen', class: '11', score: 80 },
];

export default function TableBasic() {
  return (
    <>
      <div>
        <h1>Table</h1>
        <div className="container">
          <Table columns={columns} dataSource={dataSource} pagination={{ pageSize: 5 }} />
        </div>
      </div>
      <style jsx>{`
        .div {
          padding: 1.5rem;
          max-width: 48rem;
          margin-left: auto;
          margin-right: auto;
        }
        .h1 {
          font-size: 1.5rem;
          font-weight: 600;{
          margin-bottom: 1rem;
        }
        .container {
          background-color: #ffffff;
          border-radius: 1rem;
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
          padding: 1rem;
        }
      `}</style>
    </>
  );
}
