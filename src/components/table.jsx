import React from 'react'

const tableHeading = [
  { colName: "Avatar", icon: "👤" },
  { colName: "Name", icon: "📛" },
  { colName: "Status", icon: "✅" },
]

const tableData = [
  { Avatar: "👤", Name: "John Doe", Status: "Active" },
  { Avatar: "👤", Name: "Jane Smith", Status: "Inactive" },
  { Avatar: "👤", Name: "Alice Johnson", Status: "Active" },
]

const Table = () => {
  return (
    <div className='container mx-auto p-6'>
      <h2 className='text-2xl font-bold text-center mb-4'>📊 Data Table</h2>
      <table className='border border-collapse min-w-full text-center'>
        <thead className='bg-gray-400'>
          <tr>
            {tableHeading.map((heading, index) => (
              <th key={index} className='border border-gray-500 px-4 py-2'>
                {heading.icon} {heading.colName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, rowIndex) => (
            <tr key={rowIndex} className='hover:bg-gray-50'>
              <td className='border border-gray-400 px-4 py-2'>{row.Avatar}</td>
              <td className='border border-gray-400 px-4 py-2'>{row.Name}</td>
              <td
                className={`border border-gray-400 px-4 py-2 font-semibold ${
                  row.Status === "Active" ? "text-green-600" : "text-red-600"
                }`}
              >
                {row.Status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table